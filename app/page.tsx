import { readFileSync } from "node:fs";
import { join } from "node:path";

const prototypePath = join(process.cwd(), "prototype", "index.html");
const prototype = readFileSync(prototypePath, "utf8");

function extract(pattern: RegExp, part: string): string {
  const match = prototype.match(pattern);
  if (!match?.[1]) {
    throw new Error(`Could not load the ${part} from ${prototypePath}`);
  }
  return match[1];
}

const styles = extract(/<style>([\s\S]*?)<\/style>/, "prototype styles");
const content = extract(/<body>([\s\S]*?)<\/body>/, "prototype content");

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <main dangerouslySetInnerHTML={{ __html: content }} />
    </>
  );
}

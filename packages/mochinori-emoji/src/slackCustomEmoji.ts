import type {CustomEmoji} from './customEmoji.ts';

const ALIAS = 'alias:';

/**
 * Turns the `emoji` map of a Slack workspace's
 * [`emoji.list`](https://docs.slack.dev/reference/methods/emoji.list)
 * response (name to image URL, or `alias:<name>`) into custom emoji, sorted
 * by name.
 *
 * An alias of a custom emoji gets that emoji's image. An alias of a
 * standard emoji (Slack lets an alias point at `:thumbsup:`, say) is left
 * out, as is a name that can't be typed between colons: custom emoji are
 * images, and the standard emoji is found by its own names.
 */
export function slackCustomEmoji(
  emoji: Readonly<Record<string, string>>,
): CustomEmoji[] {
  const src = (name: string, seen: Set<string>): string | undefined => {
    const value = Object.prototype.hasOwnProperty.call(emoji, name)
      ? emoji[name]
      : undefined;
    if (value === undefined || seen.has(name)) {
      return undefined;
    }
    seen.add(name);
    return value.startsWith(ALIAS)
      ? src(value.slice(ALIAS.length), seen)
      : value;
  };
  const result: CustomEmoji[] = [];
  for (const name of Object.keys(emoji).sort()) {
    const image = src(name, new Set());
    if (image !== undefined && /^[^\s:]+$/.test(name)) {
      result.push({name, src: image});
    }
  }
  return result;
}

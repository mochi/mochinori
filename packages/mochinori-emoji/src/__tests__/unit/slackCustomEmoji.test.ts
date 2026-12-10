// @vitest-environment node
import {describe, expect, it} from 'vitest';

import {slackCustomEmoji} from '../../index.ts';

const PARROT = 'https://emoji.slack-edge.com/T0/partyparrot/1.gif';
const LOGO = 'https://emoji.slack-edge.com/T0/logo/2.png';

describe('slackCustomEmoji', () => {
  it('turns emoji.list into custom emoji, sorted by name', () => {
    const emoji = Object.fromEntries([
      ['partyparrot', PARROT],
      ['logo', LOGO],
    ]);
    expect(slackCustomEmoji(emoji)).toEqual([
      {name: 'logo', src: LOGO},
      {name: 'partyparrot', src: PARROT},
    ]);
  });

  it('gives an alias the image of the emoji it names, through chains', () => {
    expect(
      slackCustomEmoji({
        parrot: 'alias:pp',
        partyparrot: PARROT,
        pp: 'alias:partyparrot',
      }),
    ).toEqual([
      {name: 'parrot', src: PARROT},
      {name: 'partyparrot', src: PARROT},
      {name: 'pp', src: PARROT},
    ]);
  });

  it('leaves out aliases of standard emoji, missing names and loops', () => {
    expect(
      slackCustomEmoji({
        a: 'alias:b',
        b: 'alias:a',
        gone: 'alias:deleted',
        thumbsup_all: 'alias:thumbsup',
      }),
    ).toEqual([]);
  });

  it('leaves out names that cannot be typed between colons', () => {
    expect(slackCustomEmoji({'a b': LOGO, 'a:b': LOGO, ok: LOGO})).toEqual([
      {name: 'ok', src: LOGO},
    ]);
  });

  it('ignores names inherited from Object.prototype', () => {
    expect(slackCustomEmoji({x: 'alias:constructor'})).toEqual([]);
  });
});

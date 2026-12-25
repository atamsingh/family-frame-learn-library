# Family Frame Learn library

Short videos for small children, each with one word: a cow, a banana, a teddy putting on socks. They're for the Learn
module of [Family Frame](https://github.com/atamsingh/family-frame).

82 cards in animals, birds, food, clothes and four rooms of a home, with names in English and Punjabi. The videos, pictures
and voices were made with AI. Food has no Punjabi names yet, and there's nothing for children older than 6.

Screens read [`library.json`](library.json) and get only the videos they show, from GitHub Pages:

```
https://atamsingh.github.io/family-frame-learn-library/library.json
```

## A card

```json
{
  "id": "animals/cow", "set": "animals", "ages": [1, 4], "emoji": "🐄", "color": "#2d4a22",
  "video": "animals/cow.mp4", "still": "animals/cow.jpg", "bytes": 3712909, "rev": "0a1b2c3d",
  "words": {
    "en": { "name": "Cow", "line": "Moo!", "audio": "animals/en/cow.m4a", "story": "animals/en/cow-story.m4a" },
    "pa": { "name": "ਗਾਂ", "say": "Gaan", "audio": "animals/pa/cow.m4a", "story": "animals/pa/cow-story.m4a" }
  }
}
```

| | |
|---|---|
| `ages` | The first and the last age it's for |
| `video` | 10 seconds, 720x1280, H.264 with its own sound |
| `still` | The picture to show until the video plays |
| `bytes`, `rev` | The video's size, and a code that changes when the video does. `check.mjs` fills these in |
| `name`, `say` | The word, and how to say it in English letters |
| `line` | A few words to show under it |
| `audio` | The spoken word, at most 2 seconds |
| `story` | A spoken line, like "Cow! The cow says, moo!", for showing the picture without the video |
| `sung` | The video itself sings the word in this language |

## How the sound goes together

- Start `audio` together with the video. Most videos are quiet for the first 2 to 4 seconds, and make their own sound then.
- The rooms of the home have sound from the start, so turn the video down while the word is spoken.
- When the video sings the word (`sung`), don't speak it as well.
- If a word isn't there in someone's language, use the English one.

## Add a card or a language

1. Put the files next to the others: small letters, with dashes for spaces.
2. Add the card to `library.json`. For a new language, add it to `languages`, then to the `words` of each card.
3. Run `node check.mjs`, and commit what it changed too.

GitHub Pages allows 1 GB in all, and about 100 GB of downloads a month.

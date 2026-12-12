# Bye 'For You' 👋 

## Remove the "For You" Tab on X (formerly Twitter)

> A Browser extension that removes the "For You" tab from X and defaults to the "Following" timeline.


- **Chrome Extension** : [chromewebstore.google.com/detail/fjliicemokgekhghidligclkcapijldf](https://chromewebstore.google.com/detail/fjliicemokgekhghidligclkcapijldf)
- **Mozilla Add-on** : [addons.mozilla.org/addon/bye-for-you](https://addons.mozilla.org/addon/bye-for-you/)


### 🚫 Say goodbye to the “For You” algorithm.

_**Bye "For You"**_ is a simple and lightweight browser extension that removes the *"For You"* tab from the top of your feed and switches you back to the *"Following"* tab so you follow only who you actually follow.

This extension does not collect any user data and operates solely on the page content of X.com. **No tracking, no data collection, no bloat**.

![Bye For You](images/bye-for-you.jpg)


## 🧩 Language Support & Contributions

This extension currently supports the following interface languages:

- **English** (en)
- **Spanish** (es)
- **French** (fr)
- **Portuguese** (pt) · by [@evolverzilla-rgb](https://github.com/evolverzilla-rgb)
- **Traditional chinese** (zh-hant, zh-tw, zh) · by [@kkukileon305](https://github.com/kkukileon305)
- **Japanese** (ja) · by [@kkukileon305](https://github.com/kkukileon305)
- **Danish** (da) · by [@ssnielsen](https://github.com/ssnielsen)

**Language-agnostic on the new X layout.** Recent versions of X expose the timeline tabs with a `data-pinned-timeline` attribute (`for-you` / `following`). When present, the extension matches tabs using that attribute instead of visible text, so it works automatically in **every interface language** without needing a translation.

The language list above is only used as a **fallback** for the legacy X layout, which has no such attribute and must be matched by its translated labels. If you're still on the old layout in an unsupported language, contributions are still welcome.

If you use X in another language and want the extension to work for you too, you can help!
<br />Open a [Pull Request](https://github.com/alterebro/bye-for-you/pulls) or [Issue](https://github.com/alterebro/bye-for-you/issues) with the translations used for the "For You" and "Following" tabs, including the language code:

```js
'es': { forYou: 'Para ti', following: 'Siguiendo' }
```

Your contribution will help users around the world escape the "For You" trap.
<br />Thanks for helping improve digital sanity! 🙌


## 🛠️ Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right corner
4. Click "Load unpacked" and select the extension directory


---

&mdash; [@alterebro](https://x.com/alterebro) 

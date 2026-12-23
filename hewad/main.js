(() => {
  'use strict';

  if (location.pathname.endsWith('/') && location.pathname !== '/') {
    const base = document.createElement('base');
    base.href = location.href;
    document.head.appendChild(base);
    history.replaceState(null, '', location.pathname.slice(0, -1) + location.search + location.hash);
  }

  // Right-click stays off, except on the email link, so the address can be copied
  // by anyone whose computer has no mail app set up.
  document.addEventListener('contextmenu', e => {
    if (!e.target.closest('a[href^="mailto:"]')) e.preventDefault();
  });

  // Nothing on the page can be reached with the Tab key. Whatever this file creates
  // that could be (images, Details buttons) sets its own tabIndex to -1.
  document.querySelectorAll('a, button').forEach(el => { el.tabIndex = -1; });

  // Artists in alphabetical order, then their eras, newest first with tours last. Each id matches a menu link in index.html.
  // A * marks a design that gets one of the larger spots in the artist's square.
  const design = [
    ['design-apollored1', 'ApolloRed1', [
      ['PLEASURES', [
        '*apollored1/pleasures',
      ]],
      ['Other', [
        'apollored1/discord',
      ]],
      ['Antagonist 2.0 Tour', [
        '*opium/merch-antagonist-2-0-tour-apollored1',
        'opium/merch-antagonist-2-0-tour-apollored1-all-1-9x16',
        'opium/merch-antagonist-2-0-tour-apollored1-all-2-1x1',
        'opium/merch-antagonist-2-0-tour-apollored1-all-2-9x16',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-1-beanie',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-1-eyes-hoodie',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-1-lip-tat-girl-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-2-beanie',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-2-eyes-hoodie',
        'opium/merch-antagonist-2-0-tour-apollored1-individual-2-lip-tat-girl-long-sleeve-t-shirt',
      ]],
    ]],
    ['design-destroy-lonely', 'Destroy Lonely', [
      ['Drop Dead Gorgeous', [
        '*destroy-lonely/merch-drop-dead-gorgeous-grey-day-tour',
        'destroy-lonely/merch-drop-dead-gorgeous-grey-day-tour-4x5',
        'destroy-lonely/merch-drop-dead-gorgeous-grey-day-tour-9x16',
        'destroy-lonely/merch-drop-dead-gorgeous-von-dutch-hollywood-1x1',
        'destroy-lonely/merch-drop-dead-gorgeous-von-dutch-hollywood-4x5',
        'destroy-lonely/merch-drop-dead-gorgeous-von-dutch-hollywood-9x16',
      ]],
      ['</3³', [
        '*destroy-lonely/merch-3',
        'destroy-lonely/3-producers',
        'destroy-lonely/merch-3-all-1-1x1',
        'destroy-lonely/merch-3-all-1-9x16',
        'destroy-lonely/merch-3-all-2-9x16',
        'destroy-lonely/merch-3-individual-cd-1x1',
        'destroy-lonely/merch-3-individual-cd-3x4',
        'destroy-lonely/merch-3-individual-cd-9x16',
        'destroy-lonely/merch-3-individual-casette-1x1',
        'destroy-lonely/merch-3-individual-casette-3x4',
        'destroy-lonely/merch-3-individual-casette-9x16',
        'destroy-lonely/merch-3-individual-coffee-table-zine-1-1x1',
        'destroy-lonely/merch-3-individual-coffee-table-zine-1-9x16',
        'destroy-lonely/merch-3-individual-coffee-table-zine-2-1x1',
        'destroy-lonely/merch-3-individual-coffee-table-zine-2-9x16',
        'destroy-lonely/merch-3-individual-digital-mixtape-1x1',
        'destroy-lonely/merch-3-individual-digital-mixtape-9x16',
        'destroy-lonely/merch-3-individual-logo-mania-hoodie-1x1',
        'destroy-lonely/merch-3-individual-logo-mania-hoodie-3x4',
        'destroy-lonely/merch-3-individual-logo-mania-hoodie-9x16',
        'destroy-lonely/merch-3-individual-piercing-girl-t-shirt-1x1',
        'destroy-lonely/merch-3-individual-piercing-girl-t-shirt-3x4',
        'destroy-lonely/merch-3-individual-piercing-girl-t-shirt-9x16',
        'destroy-lonely/merch-3-individual-top-floor-boss-poem-t-shirt-1x1',
        'destroy-lonely/merch-3-individual-top-floor-boss-poem-t-shirt-3x4',
        'destroy-lonely/merch-3-individual-top-floor-boss-poem-t-shirt-9x16',
        'destroy-lonely/merch-3-individual-witch-long-sleeve-t-shirt-1x1',
        'destroy-lonely/merch-3-individual-witch-long-sleeve-t-shirt-3x4',
        'destroy-lonely/merch-3-individual-witch-long-sleeve-t-shirt-9x16',
        'destroy-lonely/youtube-banner',
      ]],
      ['LOVE LASTS FOREVER', [
        '*destroy-lonely/giveaways-love-lasts-forever-tour-tickets-care-package',
        '*destroy-lonely/love-lasts-forever-release-party',
        '*destroy-lonely/merch-love-lasts-forever-album',
        'destroy-lonely/giveaways-love-lasts-forever-ba-flag-scavenger-hunt-1x1',
        'destroy-lonely/giveaways-love-lasts-forever-ba-flag-scavenger-hunt-9x16',
        'destroy-lonely/giveaways-love-lasts-forever-tour-tickets-care-package-9x16',
        'destroy-lonely/love-lasts-forever-release-party-9x16',
        'destroy-lonely/merch-love-lasts-forever-album-1-9x16',
        'destroy-lonely/merch-love-lasts-forever-album-2-1x1',
        'destroy-lonely/merch-love-lasts-forever-album-2-9x16',
        'destroy-lonely/merch-love-lasts-forever-fan-packs-1x1',
        'destroy-lonely/merch-love-lasts-forever-fan-packs-9x16',
        'destroy-lonely/merch-love-lasts-forever-tour-1-1x1',
        'destroy-lonely/merch-love-lasts-forever-tour-1-9x16',
        'destroy-lonely/merch-love-lasts-forever-tour-1-bby-long-sleeve-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-tour-1-bby-red-bandana',
        'destroy-lonely/merch-love-lasts-forever-tour-1-bby-worldwide-ga-hoodie',
        'destroy-lonely/merch-love-lasts-forever-tour-1-does-love-last-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-tour-1-forever-tour-jersey',
        'destroy-lonely/merch-love-lasts-forever-tour-1-love-hurts-true-story-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-tour-2-1x1',
        'destroy-lonely/merch-love-lasts-forever-tour-2-9x16',
        'destroy-lonely/merch-love-lasts-forever-tour-2-bby-long-sleeve-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-tour-2-bby-red-bandana',
        'destroy-lonely/merch-love-lasts-forever-tour-2-bby-worldwide-ga-hoodie',
        'destroy-lonely/merch-love-lasts-forever-tour-2-does-love-last-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-tour-2-forever-tour-jersey',
        'destroy-lonely/merch-love-lasts-forever-tour-2-love-hurts-true-story-t-shirt',
        'destroy-lonely/merch-love-lasts-forever-website-desktop',
        'destroy-lonely/merch-love-lasts-forever-website-mobile',
        'destroy-lonely/roblox-love-lasts-forever-merch-1-1x1',
        'destroy-lonely/roblox-love-lasts-forever-merch-1-9x16',
        'destroy-lonely/roblox-love-lasts-forever-merch-2-1x1',
        'destroy-lonely/roblox-love-lasts-forever-merch-2-9x16',
        'destroy-lonely/tiktok-shop-banner-ba-flag',
        'destroy-lonely/tiktok-shop-banner-logo',
        'destroy-lonely/tiktok-shop-icon-image',
      ]],
      ['If Looks Could Kill', [
        '*destroy-lonely/giveaways-if-looks-could-kill-gift-box-promo',
        '*destroy-lonely/merch-if-looks-could-kill-look-killa-box-set',
        '*destroy-lonely/merch-if-looks-could-kill-pop-up-look-killa-juice',
        '*destroy-lonely/roblox-if-looks-could-kill-virtual-concert',
        'destroy-lonely/giveaways-if-looks-could-kill-gift-box-instructions',
        'destroy-lonely/giveaways-if-looks-could-kill-gift-box-promo-9x16',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-banner',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-discord-16x9',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-discord-9x16',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-instructions',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-invitation',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-website-16x9',
        'destroy-lonely/giveaways-if-looks-could-kill-insidious-website-9x16',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-1x1',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-9x16',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-if-looks-could-kill-long-sleeve-t-shirt',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-killa-mask',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-look-killa-box-set',
        'destroy-lonely/merch-if-looks-could-kill-2-year-anniversary-pixel-lady-horror-hoodie',
        'destroy-lonely/merch-if-looks-could-kill-album-1x1',
        'destroy-lonely/merch-if-looks-could-kill-album-9x16',
        'destroy-lonely/merch-if-looks-could-kill-album-ghoul-hoodie',
        'destroy-lonely/merch-if-looks-could-kill-album-girl-t-shirt',
        'destroy-lonely/merch-if-looks-could-kill-album-posession-hoodie',
        'destroy-lonely/merch-if-looks-could-kill-cd',
        'destroy-lonely/merch-if-looks-could-kill-look-killa-box-set-9x16',
        'destroy-lonely/merch-if-looks-could-kill-look-killa-box-set-cd',
        'destroy-lonely/merch-if-looks-could-kill-look-killa-box-set-mask',
        'destroy-lonely/merch-if-looks-could-kill-look-killa-box-set-vhs',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-1x1',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-9x16',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-bloody-neck-long-sleeve-t-shirt',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-choker-hoodie',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-gif-gif',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-nun-hoodie',
        'destroy-lonely/merch-if-looks-could-kill-pop-up-how-u-feel-long-sleeve-t-shirt',
        'destroy-lonely/roblox-if-looks-could-kill-green-look-killa-mask-1x1',
        'destroy-lonely/roblox-if-looks-could-kill-green-look-killa-mask-9x16',
        'destroy-lonely/roblox-if-looks-could-kill-roblox-world-icon',
        'destroy-lonely/roblox-if-looks-could-kill-roblox-world-thumbnail',
        'destroy-lonely/roblox-if-looks-could-kill-the-look-killa-mask-1x1',
        'destroy-lonely/roblox-if-looks-could-kill-the-look-killa-mask-9x16',
        'destroy-lonely/roblox-if-looks-could-kill-virtual-concert-icon',
        'destroy-lonely/roblox-if-looks-could-kill-virtual-concert-thumbnail',
      ]],
      ['NO STYLIST', [
        '*destroy-lonely/merch-no-stylist-4-year-anniversary-white',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-berlin-1x1',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-berlin-9x16',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-london-1x1',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-london-9x16',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-paris-1x1',
        'destroy-lonely/giveaways-no-stylist-scavenger-hunt-paris-9x16',
        'destroy-lonely/giveaways-no-stylist-signed-vinyl-invite',
        'destroy-lonely/giveaways-no-stylist-signed-vinyl-promo-1x1',
        'destroy-lonely/giveaways-no-stylist-signed-vinyl-promo-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-fan-pages-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-fan-pages-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-nostylist-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-nostylist-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-nitro-boost-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-nitro-boost-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-promo-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-promo-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-tiktok-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-tiktok-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-twitter-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-twitter-9x16',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-youtube-1x1',
        'destroy-lonely/giveaways-no-stylist-vinyl-tour-tickets-youtube-9x16',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-black-1x1',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-black-4x5',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-black-9x16',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-hoodie',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-long-sleeve-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-trucker-hat-1',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-trucker-hat-2',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-1x1-vinyl',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-hoodie',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-long-sleeve-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-trucker-hat-1',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-trucker-hat-2',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-4x5-vinyl',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-hoodie',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-long-sleeve-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-t-shirt',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-trucker-hat-1',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-trucker-hat-2',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-individual-9x16-vinyl',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-white-4x5',
        'destroy-lonely/merch-no-stylist-4-year-anniversary-white-9x16',
        'destroy-lonely/merch-no-stylist-mixtape-1x1',
        'destroy-lonely/merch-no-stylist-mixtape-9x16',
        'destroy-lonely/merch-no-stylist-tour-1x1',
        'destroy-lonely/merch-no-stylist-tour-9x16',
        'destroy-lonely/ns-ultra-listening-party',
        'destroy-lonely/roblox-no-stylist-virtual-concert-icon-1',
        'destroy-lonely/roblox-no-stylist-virtual-concert-icon-2',
        'destroy-lonely/roblox-no-stylist-virtual-concert-thumbnail',
      ]],
      ['Other', [
        'destroy-lonely/discord',
        'destroy-lonely/email-list-1x1',
        'destroy-lonely/email-list-9x16',
      ]],
      ['Antagonist 2.0 Tour', [
        '*opium/merch-antagonist-2-0-tour-destroy-lonely',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-all-1-1x1',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-all-1-9x16',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-all-2-9x16',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-1-broken-3-hoodie',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-1-cyber-spam-t-shirt',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-1-look-pain-in-the-eye-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-1-mirror-girls-t-shirt',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-2-broken-3-hoodie',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-2-cyber-spam-t-shirt',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-2-look-pain-in-the-eye-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-destroy-lonely-individual-2-mirror-girls-t-shirt',
      ]],
    ]],
    ['design-hxg', 'HXG', [
      ['MADNESS', [
        '*hxg/madness-rage-room-listening-event',
        'hxg/giveaways-madness-complexcon-tickets-1x1',
        'hxg/giveaways-madness-complexcon-tickets-4x5',
        'hxg/giveaways-madness-complexcon-tickets-9x16',
        'hxg/madness-rage-room-listening-event-4x5',
        'hxg/madness-rage-room-listening-event-9x16',
      ]],
      ['Homixide Lifestyle 2', [
        '*hxg/giveaways-homixide-lifestyle-2-signed-cd',
        '*hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-zippo',
        '*hxg/merch-homixide-lifestyle-2-scratch-to-reveal-accessories',
        'hxg/giveaways-homixide-lifestyle-2-los-angeles-show-tickets',
        'hxg/giveaways-homixide-lifestyle-2-scavenger-hunt-png',
        'hxg/giveaways-homixide-lifestyle-2-signed-cd-3x4',
        'hxg/giveaways-homixide-lifestyle-2-signed-cd-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-1-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-1-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-2-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-2-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-3-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-all-3-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-hoodie-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-hoodie-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-sweatpants-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-sweatpants-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-55-flames-zippo-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-ashtray-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-ashtray-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-big-5-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-big-5-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-chains-cutoff-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-chains-cutoff-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-faces-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-faces-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-girl-bandana-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-girl-bandana-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-bandana-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-bandana-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-cutoff-t-shirts-black-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-cutoff-t-shirts-black-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-cutoff-t-shirts-white-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-cutoff-t-shirts-white-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-windbreaker-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-windbreaker-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-zippo-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hl2-zippo-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hardy-hoodie-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hardy-hoodie-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hot-wheels-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hot-wheels-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hot-wheels-zippo-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-hot-wheels-zippo-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-lifestyle-2-hoodies-black-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-lifestyle-2-hoodies-black-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-lifestyle-2-hoodies-white-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-lifestyle-2-hoodies-white-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-metal-t-shirts-black-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-metal-t-shirts-black-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-metal-t-shirts-white-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-metal-t-shirts-white-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-mug-shot-bandana-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-mug-shot-bandana-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-mug-shot-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-mug-shot-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-rolling-trays-black-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-rolling-trays-black-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-rolling-trays-white-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-rolling-trays-white-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-spotify-fans-first-t-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-spotify-fans-first-t-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-thermal-shirt-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-thermal-shirt-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-trucker-hats-black-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-trucker-hats-black-9x16',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-trucker-hats-white-1x1',
        'hxg/merch-homixide-lifestyle-2-album-available-now-individual-trucker-hats-white-9x16',
        'hxg/merch-homixide-lifestyle-2-album-pre-order-now-1x1',
        'hxg/merch-homixide-lifestyle-2-album-pre-order-now-9x16',
        'hxg/merch-homixide-lifestyle-2-complex-shop',
        'hxg/merch-homixide-lifestyle-2-fan-packs-1-1x1',
        'hxg/merch-homixide-lifestyle-2-fan-packs-1-9x16',
        'hxg/merch-homixide-lifestyle-2-fan-packs-2-1x1',
        'hxg/merch-homixide-lifestyle-2-fan-packs-2-9x16',
        'hxg/merch-homixide-lifestyle-2-fan-packs-all-1x1',
        'hxg/merch-homixide-lifestyle-2-fan-packs-all-9x16',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-accessories-9x16',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-cutoff-t-shirts-1x1',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-cutoff-t-shirts-9x16',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-hoodies-sweatpants-1x1',
        'hxg/merch-homixide-lifestyle-2-scratch-to-reveal-hoodies-sweatpants-9x16',
        'hxg/merch-homixide-lifestyle-2-twitch-overlay',
        'hxg/roblox-concert',
        'hxg/twitch-promo-1',
        'hxg/twitch-promo-2',
      ]],
      ['i5u5we5', [
        '*hxg/giveaways-i5u5we5-tour-tickets-promo',
        '*hxg/merch-i5u5we5-album',
        'hxg/giveaways-i5u5we5-tour-tickets-instructions',
        'hxg/giveaways-i5u5we5-tour-tickets-promo-9x16',
        'hxg/merch-i5u5we5-album-1-9x16',
        'hxg/merch-i5u5we5-album-2',
      ]],
      ['5TH AMNDMNT', [
        'hxg/merch-5th-amndmnt-album-1x1',
        'hxg/merch-5th-amndmnt-album-9x16',
      ]],
      ['Homixide Lifestyle', [
        '*hxg/merch-homixide-lifestyle-anniversary-vinyls',
        'hxg/merch-homixide-lifestyle-anniversary-vinyls-9x16',
        'hxg/merch-homixide-lifestyle-bundles-all-1x1',
        'hxg/merch-homixide-lifestyle-bundles-all-4x5',
        'hxg/merch-homixide-lifestyle-bundles-all-9x16',
        'hxg/merch-homixide-lifestyle-bundles-flames-1x1',
        'hxg/merch-homixide-lifestyle-bundles-flames-4x5',
        'hxg/merch-homixide-lifestyle-bundles-flames-9x16',
        'hxg/merch-homixide-lifestyle-bundles-hardy-1x1',
        'hxg/merch-homixide-lifestyle-bundles-hardy-4x5',
        'hxg/merch-homixide-lifestyle-bundles-hardy-9x16',
      ]],
      ['Other', [
        'hxg/discord',
      ]],
      ['Antagonist 2.0 Tour', [
        '*opium/merch-antagonist-2-0-tour-hxg',
        'opium/merch-antagonist-2-0-tour-hxg-all-1-9x16',
        'opium/merch-antagonist-2-0-tour-hxg-all-2-1x1',
        'opium/merch-antagonist-2-0-tour-hxg-all-2-9x16',
        'opium/merch-antagonist-2-0-tour-hxg-individual-1-5s-crosses-t-shirt',
        'opium/merch-antagonist-2-0-tour-hxg-individual-1-beno-meechie-hoodie',
        'opium/merch-antagonist-2-0-tour-hxg-individual-1-green-flames-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-hxg-individual-1-skull-bones-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-hxg-individual-2-5s-crosses-t-shirt',
        'opium/merch-antagonist-2-0-tour-hxg-individual-2-beno-meechie-hoodie',
        'opium/merch-antagonist-2-0-tour-hxg-individual-2-green-flames-long-sleeve-t-shirt',
        'opium/merch-antagonist-2-0-tour-hxg-individual-2-skull-bones-long-sleeve-t-shirt',
      ]],
    ]],
    ['design-ken-carson', 'Ken Carson', [
      ['xperiment', [
        '*ken-carson/giveaways-xperiment-5-days-of-xmas-promo',
        '*ken-carson/merch-xperiment-album',
        '*ken-carson/merch-xperiment-funko-pop-3-pack',
        '*ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-long-sleeve-t-shirt',
        '*ken-carson/merch-xperiment-wwe',
        '*ken-carson/merch-xperiment-cartunez',
        '*ken-carson/roblox-xperiment-merch',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-day-1',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-day-2',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-day-3',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-day-4',
        'ken-carson/giveaways-xperiment-5-days-of-xmas-day-5',
        'ken-carson/giveaways-xperiment-complexcon-tickets-1x1',
        'ken-carson/giveaways-xperiment-complexcon-tickets-4x5',
        'ken-carson/giveaways-xperiment-complexcon-tickets-9x16',
        'ken-carson/giveaways-xperiment-vinyl-bundle-1x1',
        'ken-carson/giveaways-xperiment-vinyl-bundle-4x5',
        'ken-carson/giveaways-xperiment-vinyl-bundle-9x16',
        'ken-carson/merch-xperiment-album-all-1-4x5',
        'ken-carson/merch-xperiment-album-all-1-9x16',
        'ken-carson/merch-xperiment-album-all-2-1x1',
        'ken-carson/merch-xperiment-album-all-2-4x5',
        'ken-carson/merch-xperiment-album-all-2-9x16',
        'ken-carson/merch-xperiment-album-cds-1x1',
        'ken-carson/merch-xperiment-album-cds-4x5',
        'ken-carson/merch-xperiment-album-cds-9x16',
        'ken-carson/merch-xperiment-album-clothes-1x1',
        'ken-carson/merch-xperiment-album-clothes-4x5',
        'ken-carson/merch-xperiment-album-clothes-9x16',
        'ken-carson/merch-xperiment-album-digital-albums-1x1',
        'ken-carson/merch-xperiment-album-digital-albums-4x5',
        'ken-carson/merch-xperiment-album-digital-albums-9x16',
        'ken-carson/merch-xperiment-album-vinyls-cds-1x1',
        'ken-carson/merch-xperiment-album-vinyls-cds-4x5',
        'ken-carson/merch-xperiment-album-vinyls-cds-9x16',
        'ken-carson/merch-xperiment-album-vinyls-1x1',
        'ken-carson/merch-xperiment-album-vinyls-4x5',
        'ken-carson/merch-xperiment-album-vinyls-9x16',
        'ken-carson/merch-xperiment-black-friday-cyber-monday',
        'ken-carson/merch-xperiment-funko-pop-3-pack-4x5',
        'ken-carson/merch-xperiment-funko-pop-3-pack-9x16',
        'ken-carson/merch-xperiment-gio-forbice',
        'ken-carson/merch-xperiment-pre-order-all-ex-us-1x1',
        'ken-carson/merch-xperiment-pre-order-all-ex-us-4x5',
        'ken-carson/merch-xperiment-pre-order-all-ex-us-9x16',
        'ken-carson/merch-xperiment-pre-order-all-us-1x1',
        'ken-carson/merch-xperiment-pre-order-all-us-4x5',
        'ken-carson/merch-xperiment-pre-order-all-us-9x16',
        'ken-carson/merch-xperiment-pre-order-cds-1x1',
        'ken-carson/merch-xperiment-pre-order-cds-4x5',
        'ken-carson/merch-xperiment-pre-order-cds-9x16',
        'ken-carson/merch-xperiment-pre-order-clothes-1x1',
        'ken-carson/merch-xperiment-pre-order-clothes-4x5',
        'ken-carson/merch-xperiment-pre-order-clothes-9x16',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-ex-us-1x1',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-ex-us-4x5',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-ex-us-9x16',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-us-1x1',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-us-4x5',
        'ken-carson/merch-xperiment-pre-order-vinyls-cds-us-9x16',
        'ken-carson/merch-xperiment-pre-order-vinyls-1x1',
        'ken-carson/merch-xperiment-pre-order-vinyls-4x5',
        'ken-carson/merch-xperiment-pre-order-vinyls-9x16',
        'ken-carson/merch-xperiment-tour-all-1x1',
        'ken-carson/merch-xperiment-tour-all-4x5',
        'ken-carson/merch-xperiment-tour-all-9x16',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-devil-t-shirt-1x1',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-devil-t-shirt-4x5',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-devil-t-shirt-9x16',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-long-sleeve-t-shirt-4x5',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-long-sleeve-t-shirt-9x16',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-t-shirt-1x1',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-t-shirt-4x5',
        'ken-carson/merch-xperiment-tour-individual-ed-hardy-reaper-t-shirt-9x16',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-black-1x1',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-black-4x5',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-black-9x16',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-white-1x1',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-white-4x5',
        'ken-carson/merch-xperiment-tour-individual-father-of-lsd-t-shirt-white-9x16',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-black-1x1',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-black-4x5',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-black-9x16',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-white-1x1',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-white-4x5',
        'ken-carson/merch-xperiment-tour-individual-xperiment-floral-t-shirt-white-9x16',
        'ken-carson/merch-xperiment-wwe-4x5',
        'ken-carson/merch-xperiment-wwe-9x16',
        'ken-carson/merch-xperiment-cartunez-4x5',
        'ken-carson/roblox-xperiment-merch-all-4x5',
        'ken-carson/roblox-xperiment-merch-all-9x16',
        'ken-carson/roblox-xperiment-merch-hat-chains-1x1',
        'ken-carson/roblox-xperiment-merch-hat-chains-4x5',
        'ken-carson/roblox-xperiment-merch-hat-chains-9x16',
      ]],
      ['More Chaos', [
        '*ken-carson/giveaways-more-chaos-5-days-of-xmas-promo',
        '*ken-carson/giveaways-more-chaos-wtf-scavenger-hunt',
        '*ken-carson/merch-more-chaos-complexcon-complex',
        '*ken-carson/merch-more-chaos-pre-order',
        '*ken-carson/merch-more-chaos-pre-order-individual-box-sets-38-barrel',
        'ken-carson/fan-guide',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-day-1',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-day-2',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-day-3',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-day-4',
        'ken-carson/giveaways-more-chaos-5-days-of-xmas-day-5',
        'ken-carson/giveaways-more-chaos-scavenger-hunt',
        'ken-carson/giveaways-more-chaos-signed-vinyl-1x1',
        'ken-carson/giveaways-more-chaos-signed-vinyl-3x4',
        'ken-carson/giveaways-more-chaos-signed-vinyl-9x16',
        'ken-carson/giveaways-more-chaos-wtf-giveaway-contest-all',
        'ken-carson/giveaways-more-chaos-wtf-giveaway-contest-australia-france-germany-netherlands',
        'ken-carson/giveaways-more-chaos-wtf-giveaway-contest-poland',
        'ken-carson/giveaways-more-chaos-wtf-giveaway-contest-united-kingdom',
        'ken-carson/giveaways-more-chaos-wtf-scavenger-hunt-france',
        'ken-carson/giveaways-more-chaos-wtf-scavenger-hunt-germany',
        'ken-carson/giveaways-more-chaos-wtf-scavenger-hunt-netherlands-poland-united-kingdom',
        'ken-carson/merch-more-chaos-1-year-anniversary-1x1',
        'ken-carson/merch-more-chaos-1-year-anniversary-9x16',
        'ken-carson/merch-more-chaos-album-all-1-1x1',
        'ken-carson/merch-more-chaos-album-all-1-9x16',
        'ken-carson/merch-more-chaos-album-all-2-1x1',
        'ken-carson/merch-more-chaos-album-all-2-9x16',
        'ken-carson/merch-more-chaos-album-individual-anthems-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-anthems-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-ballads-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-ballads-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-cd-1x1',
        'ken-carson/merch-more-chaos-album-individual-cd-9x16',
        'ken-carson/merch-more-chaos-album-individual-evolution-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-evolution-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-more-chaos-beanie-1x1',
        'ken-carson/merch-more-chaos-album-individual-more-chaos-beanie-9x16',
        'ken-carson/merch-more-chaos-album-individual-more-chaos-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-more-chaos-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-pentagram-long-sleeve-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-pentagram-long-sleeve-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-upside-down-chaos-t-shirt-1x1',
        'ken-carson/merch-more-chaos-album-individual-upside-down-chaos-t-shirt-9x16',
        'ken-carson/merch-more-chaos-album-individual-vinyl-1x1',
        'ken-carson/merch-more-chaos-album-individual-vinyl-9x16',
        'ken-carson/merch-more-chaos-complexcon-complex-3x4',
        'ken-carson/merch-more-chaos-complexcon-complex-9x16',
        'ken-carson/merch-more-chaos-complexcon-ken-carson-1x1',
        'ken-carson/merch-more-chaos-complexcon-ken-carson-3x4',
        'ken-carson/merch-more-chaos-complexcon-ken-carson-9x16',
        'ken-carson/merch-more-chaos-pre-order-all-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-38-barrel-1-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-38-barrel-1-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-38-barrel-2-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-1-pre-order-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-1-pre-order-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-1-sold-out-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-1-sold-out-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-2-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-friends-2-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-script-1-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-script-1-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-script-2-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-box-sets-script-2-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-vinyl-1-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-vinyl-1-9x16',
        'ken-carson/merch-more-chaos-pre-order-individual-vinyl-2-1x1',
        'ken-carson/merch-more-chaos-pre-order-individual-vinyl-2-9x16',
        'ken-carson/vinyl-pop-up-20x30',
        'ken-carson/vinyl-pop-up-8-5x11',
        'ken-carson/vinyl-pop-up-9x16',
      ]],
      ['A Great Chaos', [
        '*ken-carson/merch-a-great-chaos-album',
        '*ken-carson/merch-a-great-chaos-ed-hardy-black-friday',
        '*ken-carson/merch-a-great-chaos-tour-leg-1',
        '*ken-carson/playlists-rapcaviar',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-day-1',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-day-2',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-day-3',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-day-4',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-day-5',
        'ken-carson/giveaways-a-great-chaos-5-days-of-xmas-promo',
        'ken-carson/merch-a-great-chaos-a-great-chaos-t-shirt-1x1-1',
        'ken-carson/merch-a-great-chaos-a-great-chaos-t-shirt-1x1-2',
        'ken-carson/merch-a-great-chaos-a-great-chaos-t-shirt-9x16',
        'ken-carson/merch-a-great-chaos-album-9x16',
        'ken-carson/merch-a-great-chaos-anniversary-cd-1x1',
        'ken-carson/merch-a-great-chaos-anniversary-cd-9x16',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-cd-1x1',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-cd-9x16',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-cd-cd',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-cd-vinyl',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-1x1',
        'ken-carson/merch-a-great-chaos-anniversary-vinyl-9x16',
        'ken-carson/merch-a-great-chaos-ed-hardy-black-friday-9x16',
        'ken-carson/merch-a-great-chaos-ed-hardy-black-friday-gif-gif',
        'ken-carson/merch-a-great-chaos-ed-hardy-cyber-monday-1x1',
        'ken-carson/merch-a-great-chaos-ed-hardy-cyber-monday-9x16',
        'ken-carson/merch-a-great-chaos-ed-hardy-cyber-monday-gif-gif',
        'ken-carson/merch-a-great-chaos-im-ok-t-shirt-1x1',
        'ken-carson/merch-a-great-chaos-im-ok-t-shirt-9x16',
        'ken-carson/merch-a-great-chaos-signed-cd-1x1',
        'ken-carson/merch-a-great-chaos-signed-cd-9x16',
        'ken-carson/merch-a-great-chaos-tour-leg-1-9x16',
        'ken-carson/merch-a-great-chaos-tour-leg-3-1x1',
        'ken-carson/merch-a-great-chaos-tour-leg-3-9x16',
        'ken-carson/merch-a-great-chaos-i-need-u-t-shirt-1x1-1',
        'ken-carson/merch-a-great-chaos-i-need-u-t-shirt-1x1-2',
        'ken-carson/merch-a-great-chaos-i-need-u-t-shirt-9x16',
        'ken-carson/playlists-rap-life-1x1',
        'ken-carson/playlists-rap-life-9x16',
        'ken-carson/playlists-rapcaviar-9x16',
        'ken-carson/tiktok-shop-banner-graffiti',
        'ken-carson/tiktok-shop-banner-great-chaos',
        'ken-carson/tiktok-shop-banner-logo',
        'ken-carson/tiktok-shop-icon-a-great-chaos',
      ]],
      ['X', [
        '*ken-carson/merch-x-album',
        'ken-carson/giveaways-x-5-days-of-xmas-day-1',
        'ken-carson/giveaways-x-5-days-of-xmas-day-2',
        'ken-carson/giveaways-x-5-days-of-xmas-day-3',
        'ken-carson/giveaways-x-5-days-of-xmas-day-4',
        'ken-carson/giveaways-x-5-days-of-xmas-day-5',
        'ken-carson/giveaways-x-5-days-of-xmas-promo',
        'ken-carson/giveaways-x-discount-code-1x1',
        'ken-carson/giveaways-x-discount-code-9x16',
        'ken-carson/giveaways-x-discount-promo-1x1',
        'ken-carson/giveaways-x-discount-promo-9x16',
        'ken-carson/giveaways-x-free-shipping-code-1x1',
        'ken-carson/giveaways-x-free-shipping-code-9x16',
        'ken-carson/giveaways-x-free-shipping-promo-1x1',
        'ken-carson/giveaways-x-free-shipping-promo-9x16',
        'ken-carson/giveaways-x-scavenger-hunt-berlin-1x1',
        'ken-carson/giveaways-x-scavenger-hunt-berlin-9x16',
        'ken-carson/giveaways-x-scavenger-hunt-london-1x1',
        'ken-carson/giveaways-x-scavenger-hunt-london-9x16',
        'ken-carson/giveaways-x-scavenger-hunt-paris-1x1',
        'ken-carson/giveaways-x-scavenger-hunt-paris-9x16',
        'ken-carson/merch-x-album-9x16',
        'ken-carson/merch-x-anniversary-vinyl-available-now-1x1',
        'ken-carson/merch-x-anniversary-vinyl-available-now-9x16',
        'ken-carson/merch-x-anniversary-vinyl-order-now-1x1',
        'ken-carson/merch-x-anniversary-vinyl-order-now-9x16',
        'ken-carson/merch-x-box-set-1x1',
        'ken-carson/merch-x-box-set-9x16',
        'ken-carson/merch-x-vinyl-1x1',
        'ken-carson/merch-x-vinyl-9x16',
        'ken-carson/merch-x-xsidedown-t-shirt-1x1',
        'ken-carson/merch-x-xsidedown-t-shirt-9x16',
        'ken-carson/tiktok-shop-icon-x',
        'ken-carson/xtended-listening-party-1x1',
        'ken-carson/xtended-listening-party-9x16',
      ]],
      ['Project X', [
        '*ken-carson/merch-project-x-5-year-anniversary',
        'ken-carson/merch-project-x-5-year-anniversary-all-4x5',
        'ken-carson/merch-project-x-5-year-anniversary-all-9x16',
        'ken-carson/merch-project-x-5-year-anniversary-cd-vinyls-1x1',
        'ken-carson/merch-project-x-5-year-anniversary-cd-vinyls-4x5',
        'ken-carson/merch-project-x-5-year-anniversary-cd-vinyls-9x16',
        'ken-carson/merch-project-x-5-year-anniversary-clothes-1x1',
        'ken-carson/merch-project-x-5-year-anniversary-clothes-4x5',
        'ken-carson/merch-project-x-5-year-anniversary-clothes-9x16',
      ]],
      ['Other', [
        'ken-carson/discord',
        'ken-carson/email-list-1x1',
        'ken-carson/email-list-9x16',
        'ken-carson/mellomanic-streaming-party',
      ]],
      ['Antagonist 2.0 Tour', [
        '*opium/merch-antagonist-2-0-tour-ken-carson',
        'opium/merch-antagonist-2-0-tour-ken-carson-all-1-1x1',
        'opium/merch-antagonist-2-0-tour-ken-carson-all-1-9x16',
        'opium/merch-antagonist-2-0-tour-ken-carson-all-2-9x16',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xbullet-zip-up-hoodie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xfaces-t-shirt',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xgorecore-bloody-sweatpants',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xperiment-beanie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xperiment-gorecore-zip-up-hoodie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-1-xtagonist-tour-zip-up-hoodie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xbullet-zip-up-hoodie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xfaces-t-shirt',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xgorecore-bloody-sweatpants',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xperiment-beanie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xperiment-gorecore-zip-up-hoodie',
        'opium/merch-antagonist-2-0-tour-ken-carson-individual-2-xtagonist-tour-zip-up-hoodie',
      ]],
    ]],
    ['design-opium', 'Opium', [
      ['ComplexCon', [
        'opium/merch-complexcon',
      ]],
      ['No Fear', [
        'opium/merch-no-fear',
      ]],
    ]],
    ['design-pierre-bourne', "Pi'erre Bourne", [
      ['Made In Paris', [
        '*pierre-bourne/merch-made-in-paris-vinyls',
        'pierre-bourne/merch-made-in-paris-vinyls-9x16',
        'pierre-bourne/merch-made-in-paris-vinyls-signed-vinyl',
        'pierre-bourne/merch-made-in-paris-vinyls-unsigned-vinyl',
        'pierre-bourne/merch-made-in-paris-vinyls-vinyl',
      ]],
      ['Grails', [
        '*pierre-bourne/giveaways-grails-show-tickets-promo',
        'pierre-bourne/giveaways-grails-show-tickets-fan-pages-1x1',
        'pierre-bourne/giveaways-grails-show-tickets-fan-pages-9x16',
        'pierre-bourne/giveaways-grails-show-tickets-honeyberry-2-1x1',
        'pierre-bourne/giveaways-grails-show-tickets-honeyberry-2-9x16',
        'pierre-bourne/giveaways-grails-show-tickets-ig-1x1',
        'pierre-bourne/giveaways-grails-show-tickets-ig-9x16',
        'pierre-bourne/giveaways-grails-show-tickets-promo-9x16',
        'pierre-bourne/giveaways-grails-show-tickets-twitter-1x1',
        'pierre-bourne/giveaways-grails-show-tickets-twitter-9x16',
        'pierre-bourne/merch-grails-hoodie-t-shirts-1x1',
        'pierre-bourne/merch-grails-hoodie-t-shirts-9x16',
      ]],
      ['Good Movie', [
        '*pierre-bourne/merch-good-movie-i-love-pb-t-shirts',
        'pierre-bourne/merch-good-movie-i-love-pb-t-shirts-9x16',
      ]],
      ['Yo!88', [
        '*pierre-bourne/merch-yo-88-tracklist-t-shirts',
        'pierre-bourne/merch-yo-88-tracklist-t-shirts-9x16',
      ]],
      ["The Life Of Pi'erre 4", [
        '*pierre-bourne/merch-the-life-of-pierre-4-vinyl',
        'pierre-bourne/merch-the-life-of-pierre-4-vinyl-4x5',
        'pierre-bourne/merch-the-life-of-pierre-4-vinyl-9x16',
      ]],
      ['Other', [
        'pierre-bourne/discord',
        'pierre-bourne/merch-other-1x1',
        'pierre-bourne/merch-other-9x16',
      ]],
    ]],
    ['design-playboi-carti', 'Playboi Carti', [
      ['Antagonist 2.0 Tour', [
        '*opium/merch-antagonist-2-0-tour-playboi-carti',
        'opium/merch-antagonist-2-0-tour-playboi-carti-9x16',
      ]],
    ]],
    ['design-rema', 'Rema', [
      ['TEA', [
        '*rema/merch-tea',
        'rema/merch-tea-4x5',
        'rema/merch-tea-9x16',
      ]],
      ['Rave & Roses', [
        '*rema/merch-singles-day',
        'rema/merch-singles-day-9x16',
      ]],
      ['Other', [
        'rema/discord',
      ]],
    ]],
    ['design-untiljapan', 'untiljapan', [
      ['untiljapan Live', [
        'untiljapan/merch-untiljapan-live',
      ]],
      ['Other', [
        'untiljapan/discord',
      ]],
    ]],
  ];

  const SECTIONS = ['work', 'design'];
  const FADE_MS = 250;
  const EASE = 'cubic-bezier(0.16,1,0.3,1)';
  const SCROLL_KEYS = [' ', 'PageUp', 'PageDown', 'End', 'Home', 'ArrowLeft', 'ArrowUp', 'ArrowRight', 'ArrowDown'];

  const touch = matchMedia('(pointer: coarse)').matches;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function once(fn) {
    let done = false;
    return () => {
      if (done) return;
      done = true;
      fn();
    };
  }

  function onLoad(el, fn, timeout) {
    const run = once(fn);
    el.addEventListener('load', run, { once: true });
    el.addEventListener('error', run, { once: true });
    if (timeout) setTimeout(run, timeout);
  }

  function afterTransition(el, fn) {
    const handler = e => { if (e.target === el) run(); };
    const run = once(() => {
      el.removeEventListener('transitionend', handler);
      fn();
    });
    el.addEventListener('transitionend', handler);
    setTimeout(run, FADE_MS);
  }

  function play(el, keyframes, done) {
    el.getAnimations().forEach(a => {
      a.onfinish = a.oncancel = null;
      a.cancel();
    });
    if (reducedMotion.matches || document.hidden) {
      done();
      return;
    }
    const anim = el.animate(keyframes, { duration: FADE_MS, easing: EASE });
    const finish = once(done);
    anim.onfinish = anim.oncancel = finish;
    setTimeout(() => {
      anim.cancel();
      finish();
    }, FADE_MS + 500);
  }

  function afterSectionEnter(el, fn) {
    if (el.closest('.section-enter')) setTimeout(afterSectionEnter, 30, el, fn);
    else fn();
  }

  const LANE_LIMIT = { image: 16 };
  const BACKGROUND_LANES = touch ? [] : ['image'];
  const queue = [];
  const live = { image: 0 };
  let current = 'work';
  let loading = false;

  function queueLoad(section, lane, start) {
    queue.push({ section, lane, start });
  }

  function pump() {
    if (!loading) return;
    for (const lane in LANE_LIMIT) {
      while (live[lane] < LANE_LIMIT[lane]) {
        let i = queue.findIndex(t => t.lane === lane && t.section === current);
        if (i < 0 && BACKGROUND_LANES.includes(lane)) i = queue.findIndex(t => t.lane === lane);
        if (i < 0) break;
        const task = queue.splice(i, 1)[0];
        live[lane]++;
        task.start(once(() => {
          live[lane]--;
          pump();
        }));
      }
    }
  }

  function syncSections(entering) {
    SECTIONS.forEach(s => {
      const el = document.getElementById('section-' + s);
      const active = s === current;
      el.style.display = active ? '' : 'none';
      el.inert = !active;
      if (!active) el.classList.remove('section-shown', 'section-enter');
    });
    const el = document.getElementById('section-' + current);
    if (el.classList.contains('section-shown')) return;
    if (entering) el.classList.add('section-enter');
    el.classList.add('section-shown');
    if (entering) play(el, [{ opacity: 0 }, { opacity: 1 }], () => el.classList.remove('section-enter'));
  }

  function zoomableImage(src, label) {
    const img = new Image();
    img.className = 'fade';
    img.alt = label;
    img.tabIndex = -1;
    img.setAttribute('role', 'button');
    img.dataset.src = src;
    return img;
  }

  function loadImage(img, done, src) {
    img.addEventListener('load', () => afterSectionEnter(img, () => img.classList.add('loaded')), { once: true });
    onLoad(img, done);
    img.src = src;
  }

  // Fills a square exactly with n smaller squares in a mix of sizes. Returns how many
  // cells wide the square is, and each spot as [column, row, size].
  // 2, 3 and 5 squares can't fill a square, so those leave black corners.
  function pack(n) {
    if (n === 2) return [2, [[0, 0, 1], [1, 1, 1]]];
    if (n === 3) return [2, [[0, 0, 1], [1, 0, 1], [0, 1, 1]]];
    if (n === 5) return [3, [[0, 0, 2], [2, 0, 1], [2, 1, 1], [0, 2, 1], [1, 2, 1]]];
    const least = Math.ceil(Math.sqrt(n));
    if (least * least === n && n < 9) return [least, place(least, [], n)];
    for (const share of [0.4, 0]) {
      for (let g = least; g < least + 6; g++) {
        const spare = g * g - n;
        if (spare < n * share) continue;
        const mixes = [];
        for (let c = 0; c * 15 <= spare; c++) {
          for (let b = 0; c * 15 + b * 8 <= spare; b++) {
            const a = (spare - c * 15 - b * 8) / 3;
            if (Number.isInteger(a) && a + b + c <= n) mixes.push([a, b, c]);
          }
        }
        mixes.sort((x, y) => uneven(x) - uneven(y));
        for (const [a, b, c] of mixes) {
          const spots = place(g, [...Array(c).fill(4), ...Array(b).fill(3), ...Array(a).fill(2)], n);
          if (spots) return [g, spots];
        }
      }
    }
  }

  const uneven = ([a, b, c]) => Math.abs(b - a / 3) + Math.abs(c - b / 3);

  function place(g, large, n) {
    let seed = n;
    const random = () => {
      seed = (seed * 16807 + 11) % 2147483647;
      return seed / 2147483647;
    };
    for (let attempt = 0; attempt < 60; attempt++) {
      const taken = new Set();
      const spots = [];
      const fits = (x, y, size) => {
        for (let i = 0; i < size * size; i++) {
          if (taken.has((y + Math.floor(i / size)) * g + x + i % size)) return false;
        }
        return true;
      };
      const take = (x, y, size) => {
        for (let i = 0; i < size * size; i++) taken.add((y + Math.floor(i / size)) * g + x + i % size);
        spots.push([x, y, size]);
      };
      const done = large.every(size => {
        const open = [];
        for (let y = 0; y <= g - size; y++) {
          for (let x = 0; x <= g - size; x++) if (fits(x, y, size)) open.push([x, y]);
        }
        if (!open.length) return false;
        take(...open[Math.floor(random() * open.length)], size);
        return true;
      });
      if (!done) continue;
      for (let i = 0; i < g * g; i++) {
        if (!taken.has(i)) take(i % g, Math.floor(i / g), 1);
      }
      return spots;
    }
    return null;
  }

  // Swaps in the full-size file when a tile is too big for the small one.
  function sharpen(tile) {
    const src = tile.dataset.src;
    if (tile.dataset.sharp || tile.offsetWidth * devicePixelRatio <= 500) return;
    tile.dataset.sharp = '1';
    const pre = new Image();
    pre.onload = () => { tile.src = src; };
    pre.src = src;
  }

  function arrange(square, tiles) {
    const [g, spots] = pack(tiles.length);
    const bySize = spots.map((spot, i) => [spot, i]).sort((a, b) => b[0][2] - a[0][2] || a[1] - b[1]).map(s => s[0]);
    const order = tiles.filter(t => t.dataset.large).concat(tiles.filter(t => !t.dataset.large));
    const larges = bySize.filter(s => s[2] > 1).length;
    const first = new Set(order.slice(0, larges));
    const placed = [...first, ...tiles.filter(t => !first.has(t))].map((tile, i) => [tile, bySize[i]]);
    square.classList.toggle('dense', tiles.length > 5);
    square.querySelectorAll('img').forEach(img => img.classList.add('out'));
    placed.forEach(([tile, [x, y, size]]) => {
      tile.classList.remove('out');
      tile.style.left = x / g * 100 + '%';
      tile.style.top = y / g * 100 + '%';
      tile.style.width = tile.style.height = size / g * 100 + '%';
    });
    square.shown = placed.sort((a, b) => a[1][1] - b[1][1] || a[1][0] - b[1][0]).map(p => p[0]);
    setTimeout(() => square.shown.forEach(t => { if (t.classList.contains('loaded')) sharpen(t); }), 500);
  }

  // One square per artist holding every design. Picking an era repacks it with that era only.
  const designBox = document.getElementById('designbox');
  design.forEach(([id, artist, eras]) => {
    const group = document.createElement('div');
    group.id = id;
    group.className = 'design-group href-section';
    const heading = document.createElement('h3');
    heading.className = 'exp-group';
    heading.textContent = artist;
    const names = document.createElement('div');
    names.className = 'era-names';
    const square = document.createElement('div');
    square.className = 'design-square';
    group.append(heading, names, square);
    designBox.appendChild(group);

    // Artists take no room until they start loading, so the page can't be
    // scrolled into empty space below what has come in.
    group.style.display = 'none';

    const all = [];
    const choices = eras.map(([name, files]) => [name, files.map((file, i) => {
      const large = file[0] === '*';
      const path = file.replace('*', '') + '.webp';
      const img = zoomableImage('design/' + path, artist + ', ' + name + ', ' + (i + 1) + ' of ' + files.length);
      if (large) img.dataset.large = '1';
      square.appendChild(img);
      all.push(img);
      queueLoad('design', 'image', done => {
        group.style.display = '';
        img.addEventListener('load', () => {
          img.classList.toggle('tall', img.naturalHeight > img.naturalWidth);
          sharpen(img);
        }, { once: true });
        loadImage(img, done, 'design/small/' + path);
      });
      return img;
    })]);
    if (choices.length > 1) choices.unshift(['All', all]);
    const buttons = choices.map(([name, tiles]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.tabIndex = -1;
      btn.className = 'era-name';
      btn.textContent = name;
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        arrange(square, tiles);
      });
      names.appendChild(btn);
      return btn;
    });
    buttons[0].setAttribute('aria-pressed', 'true');
    buttons.slice(1).forEach(b => b.setAttribute('aria-pressed', 'false'));
    arrange(square, all);
  });

  document.querySelectorAll('.work').forEach(entry => {
    const duties = entry.querySelector('.duties');
    if (!duties) return;
    duties.id = entry.id + '-duties';
    const wrap = document.createElement('div');
    wrap.className = 'duties-wrap';
    duties.replaceWith(wrap);
    wrap.appendChild(duties);
    entry.classList.add('collapsed');

    const btn = document.createElement('button');
    btn.tabIndex = -1;
    btn.type = 'button';
    btn.className = 'duty-toggle';
    btn.textContent = 'Details';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', duties.id);
    entry.querySelector('.work-info').appendChild(btn);

    let busy = false;
    btn.addEventListener('click', () => {
      if (busy) return;
      busy = true;
      const opening = entry.classList.contains('collapsed');
      btn.setAttribute('aria-expanded', String(opening));
      btn.textContent = opening ? 'Hide' : 'Details';
      entry.classList.remove('collapsed');
      const open = { height: wrap.offsetHeight + 'px', opacity: 1, overflow: 'hidden' };
      const closed = { height: '0px', opacity: 0, overflow: 'hidden' };
      play(wrap, opening ? [closed, open] : [open, closed], () => {
        busy = false;
        if (!opening) entry.classList.add('collapsed');
      });
    });
  });

  syncSections();

  const lightbox = document.getElementById('lightbox');
  const lbImg = new Image();
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');
  lbImg.alt = '';
  lightbox.insertBefore(lbImg, lbNext);
  let lbList = [], lbIndex = 0, lbBusy = false, lbToken = 0;
  let touchX = null, touchY = null, swiped = false;

  const lbIsOpen = () => lightbox.classList.contains('lb-visible');
  const lbClose = document.getElementById('lb-close');
  const backdrop = [document.querySelector('.mobile-bar'), document.querySelector('.site-root')];
  let lbReturnFocus = null, usingKeyboard = false;

  document.addEventListener('keydown', () => { usingKeyboard = true; }, true);
  document.addEventListener('pointerdown', () => { usingKeyboard = false; }, true);

  function setBackdropInert(on, ...extra) {
    backdrop.concat(extra).forEach(el => { el.inert = on; });
  }

  function keyboardFocus(el) {
    if (usingKeyboard && el) el.focus({ preventScroll: true });
  }
  const lbWrap = i => (i + lbList.length) % lbList.length;

  function lbShow(then) {
    const token = ++lbToken;
    const src = lbList[lbIndex];
    const pre = new Image();
    onLoad(pre, () => {
      if (token !== lbToken) return;
      lbImg.src = src;
      lbImg.alt = 'Image ' + (lbIndex + 1) + ' of ' + lbList.length;
      if (then) then();
    }, 8000);
    pre.src = src;
    [-1, 1].forEach(d => { new Image().src = lbList[lbWrap(lbIndex + d)]; });
  }

  function lbNav(dir) {
    if (lbList.length <= 1) return;
    lbIndex = lbWrap(lbIndex + dir);
    lbShow();
  }

  function openLightbox(trigger) {
    if (lbBusy) return;
    const imgs = trigger.closest('.design-square').shown;
    lbList = imgs.map(img => img.dataset.src);
    lbIndex = imgs.indexOf(trigger);
    const visibility = lbList.length === 1 ? 'hidden' : '';
    [lbPrev, lbNext].forEach(el => { el.style.visibility = visibility; });
    lbBusy = true;
    lbReturnFocus = trigger;
    lbShow(() => {
      lightbox.classList.add('lb-visible');
      setBackdropInert(true, nav);
      keyboardFocus(lbClose);
      void lightbox.offsetHeight;
      lightbox.classList.add('lb-open');
      afterTransition(lightbox, () => { lbBusy = false; });
    });
  }

  function closeLightbox() {
    if (lbBusy) return;
    lbBusy = true;
    lightbox.classList.remove('lb-open');
    afterTransition(lightbox, () => {
      lightbox.classList.remove('lb-visible');
      setBackdropInert(false, nav);
      keyboardFocus(lbReturnFocus);
      lbBusy = false;
    });
  }

  lightbox.addEventListener('touchstart', e => {
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
    swiped = false;
  }, { passive: true });

  lightbox.addEventListener('touchcancel', () => { touchX = null; }, { passive: true });

  lightbox.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    const dy = e.changedTouches[0].clientY - touchY;
    touchX = null;
    if (Math.abs(dy) > Math.abs(dx) && dy > 80) {
      swiped = true;
      closeLightbox();
    } else if (Math.abs(dx) >= 40) {
      swiped = true;
      lbNav(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  const main = document.querySelector('.main');
  let padHeight = 0, padLockUntil = 0;

  function dropScrollPad() {
    if (!padHeight) return;
    main.style.paddingBottom = '';
    padHeight = 0;
  }

  window.addEventListener('scroll', () => {
    if (!padHeight || performance.now() < padLockUntil) return;
    const natural = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (window.scrollY <= Math.max(0, natural)) dropScrollPad();
  }, { passive: true });

  window.addEventListener('resize', dropScrollPad);

  function scrollToId(id) {
    const el = document.getElementById(id);
    // Anything still waiting to load takes no room, which would put the target in the wrong place.
    document.querySelectorAll('.design-group').forEach(box => { box.style.display = ''; });
    const anchor = el.closest('[id^="section-"]').querySelector('.href-section');
    const top = el.getBoundingClientRect().top - anchor.getBoundingClientRect().top;
    const reach = document.documentElement.scrollHeight - padHeight - window.innerHeight;
    if (top > reach) {
      padHeight = Math.max(padHeight, top - reach);
      main.style.paddingBottom = padHeight + 'px';
      padLockUntil = performance.now() + 1500;
    }
    window.scrollTo({ top, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  }

  function showSection(name) {
    if (name === current) return;
    document.querySelectorAll('[data-section]').forEach(btn => {
      if (btn.dataset.section === name) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    document.querySelectorAll('.sub-btns').forEach(sub => {
      sub.style.display = sub.id === 'sub-' + name ? '' : 'none';
    });
    current = name;
    syncSections(true);
    pump();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  const nav = document.getElementById('mobile-nav');
  const menuBtn = document.getElementById('mobile-bar-btn');
  let navOpen = false, navBusy = false, navToken = 0;

  function setMenuState(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function openNav() {
    if (navBusy) return;
    navOpen = navBusy = true;
    setMenuState(true);
    nav.classList.add('visible');
    setBackdropInert(true);
    keyboardFocus(document.getElementById('mobile-nav-close'));
    void nav.offsetHeight;
    nav.classList.add('open');
    const token = ++navToken;
    afterTransition(nav, () => { if (token === navToken) navBusy = false; });
  }

  function closeNav(section) {
    if (navBusy) return;
    navOpen = false;
    navBusy = true;
    setMenuState(false);
    if (section) showSection(section);
    nav.classList.remove('open');
    const token = ++navToken;
    afterTransition(nav, () => {
      if (token !== navToken) return;
      nav.classList.remove('visible');
      setBackdropInert(false);
      if (!section) keyboardFocus(menuBtn);
      navBusy = false;
    });
  }

  matchMedia('(max-width:1575px)').addEventListener('change', e => {
    if (e.matches || !navOpen) return;
    navBusy = false;
    closeNav();
  });

  document.addEventListener('click', e => {
    const t = e.target;
    if (lbIsOpen()) {
      if (swiped) swiped = false;
      else if (t === lbPrev) lbNav(-1);
      else if (t === lbNext) lbNav(1);
      else closeLightbox();
      return;
    }
    if (t.matches('.design img')) {
      openLightbox(t);
      return;
    }
    const sectionBtn = t.closest('[data-section]');
    if (sectionBtn) {
      if (navOpen) closeNav(sectionBtn.dataset.section);
      else showSection(sectionBtn.dataset.section);
      return;
    }
    const scrollBtn = t.closest('[data-scroll]');
    if (scrollBtn) scrollToId(scrollBtn.dataset.scroll);
    else if (t.closest('#mobile-bar-btn')) openNav();
    else if (t === nav || t.closest('#mobile-nav-close')) closeNav();
  });

  document.addEventListener('mousedown', e => e.preventDefault());

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img')) {
      e.preventDefault();
      openLightbox(e.target);
    } else if (lbIsOpen()) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNav(-1);
      else if (e.key === 'ArrowRight') lbNav(1);
    } else if (navOpen && e.key === 'Escape') {
      closeNav();
    }
  });

  const blockScroll = e => e.preventDefault();
  const blockKeys = e => { if (e.key === 'Tab' || SCROLL_KEYS.includes(e.key)) e.preventDefault(); };
  document.addEventListener('wheel', blockScroll, { passive: false });
  document.addEventListener('keydown', blockKeys);

  function unlock() {
    document.getElementById('site-lock').remove();
    document.removeEventListener('wheel', blockScroll);
    document.removeEventListener('keydown', blockKeys);
    document.body.style.opacity = '1';
  }

  function reveal() {
    if (parseFloat(getComputedStyle(document.body).opacity) < 1) document.body.classList.add('fade-in');
    setTimeout(unlock, 800);
  }

  function start() {
    loading = true;
    pump();
    if (!document.hidden) {
      reveal();
      return;
    }
    document.addEventListener('visibilitychange', function onVisible() {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', onVisible);
      reveal();
    });
  }

  const critical = Array.from(document.querySelectorAll('.mobile-bar-logo, .logo, .entry-logo'));
  Promise.all(critical.map(img => img.complete || new Promise(resolve => onLoad(img, resolve)))).then(start);
})();

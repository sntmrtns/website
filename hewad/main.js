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

  // Artists in alphabetical order, then their eras, in the order of the numbered portfolio folders. Work with no era has no era name. Each id matches a menu link in index.html.
  // Every block inside an era is one square. Every line inside a block is one image in it, shown one at a time:
  // each design, and each other size, colour or wording of it.
  const design = [
    ['design-apollored1', 'ApolloRed1', [
      ['Antagonist 2.0 Tour', [
        [
          'apollored1/antagonist-2-0-tour/1-1',
          'apollored1/antagonist-2-0-tour/1-2',
          'apollored1/antagonist-2-0-tour/1-3',
          'apollored1/antagonist-2-0-tour/1-4',
          'apollored1/antagonist-2-0-tour/1-5',
        ],
        [
          'apollored1/antagonist-2-0-tour/2-1',
          'apollored1/antagonist-2-0-tour/2-2',
          'apollored1/antagonist-2-0-tour/2-3',
          'apollored1/antagonist-2-0-tour/2-4',
          'apollored1/antagonist-2-0-tour/2-5',
        ],
      ]],
      ['Other', [
        [
          'apollored1/other/1',
        ],
      ]],
    ]],
    ['design-bas', 'Bas', [
      ['', [
        [
          'bas/1',
          'bas/2',
        ],
      ]],
    ]],
    ['design-destroy-lonely', 'Destroy Lonely', [
      ['Drop Dead Gorgeous', [
        [
          'destroy-lonely/drop-dead-gorgeous/von-dutch-hollywod-1',
          'destroy-lonely/drop-dead-gorgeous/von-dutch-hollywod-2',
          'destroy-lonely/drop-dead-gorgeous/von-dutch-hollywod-3',
        ],
        [
          'destroy-lonely/drop-dead-gorgeous/grey-day-tour-1',
          'destroy-lonely/drop-dead-gorgeous/grey-day-tour-3',
          'destroy-lonely/drop-dead-gorgeous/grey-day-tour-2',
        ],
      ]],
      ['</3³', [
        [
          'destroy-lonely/broken-hearts-3/1',
        ],
        [
          'destroy-lonely/broken-hearts-3/merch-1-1',
          'destroy-lonely/broken-hearts-3/merch-1-2',
          'destroy-lonely/broken-hearts-3/merch-1-3',
          'destroy-lonely/broken-hearts-3/merch-1-4',
          'destroy-lonely/broken-hearts-3/merch-1-5',
          'destroy-lonely/broken-hearts-3/merch-1-6',
          'destroy-lonely/broken-hearts-3/merch-1-7',
          'destroy-lonely/broken-hearts-3/merch-1-8',
          'destroy-lonely/broken-hearts-3/merch-1-9',
          'destroy-lonely/broken-hearts-3/merch-1-10',
          'destroy-lonely/broken-hearts-3/merch-1-11',
          'destroy-lonely/broken-hearts-3/merch-1-12',
          'destroy-lonely/broken-hearts-3/merch-1-13',
          'destroy-lonely/broken-hearts-3/merch-1-14',
          'destroy-lonely/broken-hearts-3/merch-1-15',
          'destroy-lonely/broken-hearts-3/merch-1-16',
          'destroy-lonely/broken-hearts-3/merch-1-17',
          'destroy-lonely/broken-hearts-3/merch-1-18',
          'destroy-lonely/broken-hearts-3/merch-1-19',
          'destroy-lonely/broken-hearts-3/merch-1-20',
          'destroy-lonely/broken-hearts-3/merch-1-21',
          'destroy-lonely/broken-hearts-3/merch-1-22',
          'destroy-lonely/broken-hearts-3/merch-1-23',
          'destroy-lonely/broken-hearts-3/merch-1-24',
        ],
        [
          'destroy-lonely/broken-hearts-3/merch-2-1',
          'destroy-lonely/broken-hearts-3/merch-2-2',
          'destroy-lonely/broken-hearts-3/merch-2-3',
          'destroy-lonely/broken-hearts-3/merch-2-4',
        ],
      ]],
      ['LOVE LASTS FOREVER', [
        [
          'destroy-lonely/love-lasts-forever/release-party-1',
          'destroy-lonely/love-lasts-forever/release-party-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-1-1',
          'destroy-lonely/love-lasts-forever/merch-1-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-2-1',
          'destroy-lonely/love-lasts-forever/merch-2-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-3-1',
          'destroy-lonely/love-lasts-forever/merch-3-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-4-1',
          'destroy-lonely/love-lasts-forever/merch-4-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/merch-5-1',
          'destroy-lonely/love-lasts-forever/merch-5-2',
          'destroy-lonely/love-lasts-forever/merch-5-3',
          'destroy-lonely/love-lasts-forever/merch-5-4',
          'destroy-lonely/love-lasts-forever/merch-5-5',
          'destroy-lonely/love-lasts-forever/merch-5-6',
          'destroy-lonely/love-lasts-forever/merch-5-7',
          'destroy-lonely/love-lasts-forever/merch-5-8',
        ],
        [
          'destroy-lonely/love-lasts-forever/giveaways-1-1',
          'destroy-lonely/love-lasts-forever/giveaways-1-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/giveaways-2-1',
          'destroy-lonely/love-lasts-forever/giveaways-2-2',
        ],
        [
          'destroy-lonely/love-lasts-forever/roblox-1',
          'destroy-lonely/love-lasts-forever/roblox-2',
        ],
      ]],
      ['If Looks Could Kill', [
        [
          'destroy-lonely/if-looks-could-kill/merch-1-1',
          'destroy-lonely/if-looks-could-kill/merch-1-2',
          'destroy-lonely/if-looks-could-kill/merch-1-3',
          'destroy-lonely/if-looks-could-kill/merch-1-4',
          'destroy-lonely/if-looks-could-kill/merch-1-5',
        ],
        [
          'destroy-lonely/if-looks-could-kill/merch-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/merch-3-1',
          'destroy-lonely/if-looks-could-kill/merch-3-2',
          'destroy-lonely/if-looks-could-kill/merch-3-3',
          'destroy-lonely/if-looks-could-kill/merch-3-4',
          'destroy-lonely/if-looks-could-kill/merch-3-5',
          'destroy-lonely/if-looks-could-kill/merch-3-6',
          'destroy-lonely/if-looks-could-kill/merch-3-7',
        ],
        [
          'destroy-lonely/if-looks-could-kill/merch-4-1',
          'destroy-lonely/if-looks-could-kill/merch-4-2',
          'destroy-lonely/if-looks-could-kill/merch-4-3',
          'destroy-lonely/if-looks-could-kill/merch-4-4',
          'destroy-lonely/if-looks-could-kill/merch-4-5',
        ],
        [
          'destroy-lonely/if-looks-could-kill/merch-5-1',
          'destroy-lonely/if-looks-could-kill/merch-5-2',
          'destroy-lonely/if-looks-could-kill/merch-5-3',
          'destroy-lonely/if-looks-could-kill/merch-5-4',
          'destroy-lonely/if-looks-could-kill/merch-5-5',
          'destroy-lonely/if-looks-could-kill/merch-5-6',
        ],
        [
          'destroy-lonely/if-looks-could-kill/giveaway-1-1',
          'destroy-lonely/if-looks-could-kill/giveaway-1-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/giveaway-2-1',
          'destroy-lonely/if-looks-could-kill/giveaway-2-2',
          'destroy-lonely/if-looks-could-kill/giveaway-2-3',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-1-1',
          'destroy-lonely/if-looks-could-kill/roblox-1-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-2-1',
          'destroy-lonely/if-looks-could-kill/roblox-2-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-3-1',
          'destroy-lonely/if-looks-could-kill/roblox-3-2',
        ],
        [
          'destroy-lonely/if-looks-could-kill/roblox-4-1',
          'destroy-lonely/if-looks-could-kill/roblox-4-2',
        ],
      ]],
      ['NO STYLIST', [
        [
          'destroy-lonely/no-stylist/1',
        ],
        [
          'destroy-lonely/no-stylist/merch-1-1',
          'destroy-lonely/no-stylist/merch-1-2',
        ],
        [
          'destroy-lonely/no-stylist/merch-2-1',
          'destroy-lonely/no-stylist/merch-2-2',
        ],
        [
          'destroy-lonely/no-stylist/merch-3-1',
          'destroy-lonely/no-stylist/merch-3-2',
          'destroy-lonely/no-stylist/merch-3-3',
          'destroy-lonely/no-stylist/merch-3-4',
          'destroy-lonely/no-stylist/merch-3-5',
          'destroy-lonely/no-stylist/merch-3-6',
          'destroy-lonely/no-stylist/merch-3-7',
          'destroy-lonely/no-stylist/merch-3-8',
          'destroy-lonely/no-stylist/merch-3-9',
          'destroy-lonely/no-stylist/merch-3-10',
          'destroy-lonely/no-stylist/merch-3-11',
          'destroy-lonely/no-stylist/merch-3-12',
          'destroy-lonely/no-stylist/merch-3-13',
          'destroy-lonely/no-stylist/merch-3-14',
          'destroy-lonely/no-stylist/merch-3-15',
          'destroy-lonely/no-stylist/merch-3-16',
          'destroy-lonely/no-stylist/merch-3-17',
          'destroy-lonely/no-stylist/merch-3-18',
          'destroy-lonely/no-stylist/merch-3-19',
          'destroy-lonely/no-stylist/merch-3-20',
          'destroy-lonely/no-stylist/merch-3-21',
        ],
        [
          'destroy-lonely/no-stylist/giveaway-1-1',
          'destroy-lonely/no-stylist/giveaway-1-2',
          'destroy-lonely/no-stylist/giveaway-1-3',
        ],
        [
          'destroy-lonely/no-stylist/giveaway-2-1',
          'destroy-lonely/no-stylist/giveaway-2-2',
          'destroy-lonely/no-stylist/giveaway-2-3',
          'destroy-lonely/no-stylist/giveaway-2-4',
          'destroy-lonely/no-stylist/giveaway-2-5',
          'destroy-lonely/no-stylist/giveaway-2-6',
          'destroy-lonely/no-stylist/giveaway-2-7',
          'destroy-lonely/no-stylist/giveaway-2-8',
          'destroy-lonely/no-stylist/giveaway-2-9',
          'destroy-lonely/no-stylist/giveaway-2-10',
          'destroy-lonely/no-stylist/giveaway-2-11',
          'destroy-lonely/no-stylist/giveaway-2-12',
          'destroy-lonely/no-stylist/giveaway-2-13',
          'destroy-lonely/no-stylist/giveaway-2-14',
        ],
        [
          'destroy-lonely/no-stylist/giveaway-3-1',
          'destroy-lonely/no-stylist/giveaway-3-2',
          'destroy-lonely/no-stylist/giveaway-3-3',
          'destroy-lonely/no-stylist/giveaway-3-4',
          'destroy-lonely/no-stylist/giveaway-3-5',
          'destroy-lonely/no-stylist/giveaway-3-6',
        ],
        [
          'destroy-lonely/no-stylist/4',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'destroy-lonely/antagonist-2-0-tour/1-1',
          'destroy-lonely/antagonist-2-0-tour/1-2',
          'destroy-lonely/antagonist-2-0-tour/1-3',
          'destroy-lonely/antagonist-2-0-tour/1-4',
          'destroy-lonely/antagonist-2-0-tour/1-5',
          'destroy-lonely/antagonist-2-0-tour/1-6',
        ],
        [
          'destroy-lonely/antagonist-2-0-tour/2-1',
          'destroy-lonely/antagonist-2-0-tour/2-2',
          'destroy-lonely/antagonist-2-0-tour/2-3',
          'destroy-lonely/antagonist-2-0-tour/2-4',
          'destroy-lonely/antagonist-2-0-tour/2-5',
          'destroy-lonely/antagonist-2-0-tour/2-6',
        ],
      ]],
      ['Other', [
        [
          'destroy-lonely/other/1-1',
          'destroy-lonely/other/1-2',
        ],
        [
          'destroy-lonely/other/2',
        ],
      ]],
    ]],
    ['design-dreamville', 'Dreamville', [
      ['', [
        [
          'dreamville/1',
          'dreamville/2',
        ],
        [
          'dreamville/3',
          'dreamville/4',
        ],
      ]],
    ]],
    ['design-hxg', 'HXG', [
      ['MADNESS', [
        [
          'hxg/madness/1-1',
          'hxg/madness/1-2',
          'hxg/madness/1-3',
        ],
        [
          'hxg/madness/2-1',
          'hxg/madness/2-2',
          'hxg/madness/2-3',
        ],
      ]],
      ['Homixide Lifestyle 2', [
        [
          'hxg/homixide-lifestyle-2/merch-1-1',
          'hxg/homixide-lifestyle-2/merch-1-2',
          'hxg/homixide-lifestyle-2/merch-1-3',
          'hxg/homixide-lifestyle-2/merch-1-4',
          'hxg/homixide-lifestyle-2/merch-1-5',
          'hxg/homixide-lifestyle-2/merch-1-6',
        ],
        [
          'hxg/homixide-lifestyle-2/merch-2-1',
          'hxg/homixide-lifestyle-2/merch-2-2',
          'hxg/homixide-lifestyle-2/merch-2-3',
          'hxg/homixide-lifestyle-2/merch-2-4',
          'hxg/homixide-lifestyle-2/merch-2-5',
          'hxg/homixide-lifestyle-2/merch-2-6',
        ],
        [
          'hxg/homixide-lifestyle-2/merch-3-1',
          'hxg/homixide-lifestyle-2/merch-3-2',
        ],
        [
          'hxg/homixide-lifestyle-2/merch-4',
        ],
        [
          'hxg/homixide-lifestyle-2/giveaways-1',
        ],
        [
          'hxg/homixide-lifestyle-2/giveaways-2-1',
          'hxg/homixide-lifestyle-2/giveaways-2-2',
          'hxg/homixide-lifestyle-2/giveaways-2-3',
        ],
        [
          'hxg/homixide-lifestyle-2/giveaways-3',
        ],
        [
          'hxg/homixide-lifestyle-2/3',
        ],
      ]],
      ['i5u5we5', [
        [
          'hxg/i5u5we5/merch-1-1',
          'hxg/i5u5we5/merch-1-2',
        ],
        [
          'hxg/i5u5we5/merch-2',
        ],
        [
          'hxg/i5u5we5/giveaway-1',
          'hxg/i5u5we5/giveaway-2',
        ],
      ]],
      ['5TH AMNDMNT', [
        [
          'hxg/5th-amndmnt/1',
          'hxg/5th-amndmnt/2',
        ],
      ]],
      ['Homixide Lifestyle', [
        [
          'hxg/homixide-lifestyle/1-1',
          'hxg/homixide-lifestyle/1-2',
        ],
        [
          'hxg/homixide-lifestyle/2-1',
          'hxg/homixide-lifestyle/2-2',
          'hxg/homixide-lifestyle/2-3',
          'hxg/homixide-lifestyle/2-4',
          'hxg/homixide-lifestyle/2-5',
          'hxg/homixide-lifestyle/2-6',
          'hxg/homixide-lifestyle/2-7',
          'hxg/homixide-lifestyle/2-8',
          'hxg/homixide-lifestyle/2-9',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'hxg/antagonist-2-0-tour/1-1',
          'hxg/antagonist-2-0-tour/1-2',
          'hxg/antagonist-2-0-tour/1-3',
          'hxg/antagonist-2-0-tour/1-4',
          'hxg/antagonist-2-0-tour/1-5',
          'hxg/antagonist-2-0-tour/1-6',
        ],
        [
          'hxg/antagonist-2-0-tour/2-1',
          'hxg/antagonist-2-0-tour/2-2',
          'hxg/antagonist-2-0-tour/2-3',
          'hxg/antagonist-2-0-tour/2-4',
          'hxg/antagonist-2-0-tour/2-5',
          'hxg/antagonist-2-0-tour/2-6',
        ],
      ]],
      ['Other', [
        [
          'hxg/other/1-1',
          'hxg/other/1-2',
        ],
        [
          'hxg/other/2',
        ],
      ]],
    ]],
    ['design-ken-carson', 'Ken Carson', [
      ['xperiment', [
        [
          'ken-carson/xperiment/merch-1-1',
          'ken-carson/xperiment/merch-1-2',
          'ken-carson/xperiment/merch-1-3',
          'ken-carson/xperiment/merch-1-4',
          'ken-carson/xperiment/merch-1-5',
          'ken-carson/xperiment/merch-1-6',
          'ken-carson/xperiment/merch-1-7',
          'ken-carson/xperiment/merch-1-8',
          'ken-carson/xperiment/merch-1-9',
          'ken-carson/xperiment/merch-1-10',
          'ken-carson/xperiment/merch-1-11',
          'ken-carson/xperiment/merch-1-12',
          'ken-carson/xperiment/merch-1-13',
          'ken-carson/xperiment/merch-1-14',
          'ken-carson/xperiment/merch-1-15',
          'ken-carson/xperiment/merch-1-16',
          'ken-carson/xperiment/merch-1-17',
          'ken-carson/xperiment/merch-1-18',
        ],
        [
          'ken-carson/xperiment/merch-2-1',
          'ken-carson/xperiment/merch-2-2',
          'ken-carson/xperiment/merch-2-3',
          'ken-carson/xperiment/merch-2-4',
          'ken-carson/xperiment/merch-2-5',
          'ken-carson/xperiment/merch-2-6',
          'ken-carson/xperiment/merch-2-7',
          'ken-carson/xperiment/merch-2-8',
          'ken-carson/xperiment/merch-2-9',
          'ken-carson/xperiment/merch-2-10',
          'ken-carson/xperiment/merch-2-11',
          'ken-carson/xperiment/merch-2-12',
          'ken-carson/xperiment/merch-2-13',
          'ken-carson/xperiment/merch-2-14',
          'ken-carson/xperiment/merch-2-15',
          'ken-carson/xperiment/merch-2-16',
          'ken-carson/xperiment/merch-2-17',
          'ken-carson/xperiment/merch-2-18',
          'ken-carson/xperiment/merch-2-19',
          'ken-carson/xperiment/merch-2-20',
          'ken-carson/xperiment/merch-2-21',
          'ken-carson/xperiment/merch-2-22',
          'ken-carson/xperiment/merch-2-23',
          'ken-carson/xperiment/merch-2-24',
        ],
        [
          'ken-carson/xperiment/merch-3-1',
          'ken-carson/xperiment/merch-3-2',
          'ken-carson/xperiment/merch-3-3',
        ],
        [
          'ken-carson/xperiment/merch-4-1',
          'ken-carson/xperiment/merch-4-2',
        ],
        [
          'ken-carson/xperiment/merch-5',
        ],
        [
          'ken-carson/xperiment/merch-6',
        ],
        [
          'ken-carson/xperiment/merch-7-1',
          'ken-carson/xperiment/merch-7-2',
          'ken-carson/xperiment/merch-7-3',
        ],
        [
          'ken-carson/xperiment/giveaways-1-1',
          'ken-carson/xperiment/giveaways-1-2',
          'ken-carson/xperiment/giveaways-1-3',
        ],
        [
          'ken-carson/xperiment/giveaways-2-1',
          'ken-carson/xperiment/giveaways-2-2',
          'ken-carson/xperiment/giveaways-2-3',
        ],
        [
          'ken-carson/xperiment/giveaways-3-1',
          'ken-carson/xperiment/giveaways-3-2',
          'ken-carson/xperiment/giveaways-3-3',
          'ken-carson/xperiment/giveaways-3-4',
          'ken-carson/xperiment/giveaways-3-5',
          'ken-carson/xperiment/giveaways-3-6',
        ],
        [
          'ken-carson/xperiment/roblox-1-1',
          'ken-carson/xperiment/roblox-1-2',
          'ken-carson/xperiment/roblox-1-3',
          'ken-carson/xperiment/roblox-1-4',
          'ken-carson/xperiment/roblox-1-5',
          'ken-carson/xperiment/roblox-1-6',
        ],
      ]],
      ['More Chaos', [
        [
          'ken-carson/more-chaos/merch-1-1',
          'ken-carson/more-chaos/merch-1-2',
          'ken-carson/more-chaos/merch-1-3',
          'ken-carson/more-chaos/merch-1-4',
          'ken-carson/more-chaos/merch-1-5',
          'ken-carson/more-chaos/merch-1-6',
          'ken-carson/more-chaos/merch-1-7',
          'ken-carson/more-chaos/merch-1-8',
        ],
        [
          'ken-carson/more-chaos/merch-2-1',
          'ken-carson/more-chaos/merch-2-2',
          'ken-carson/more-chaos/merch-2-3',
          'ken-carson/more-chaos/merch-2-4',
          'ken-carson/more-chaos/merch-2-5',
          'ken-carson/more-chaos/merch-2-6',
        ],
        [
          'ken-carson/more-chaos/merch-3-1',
          'ken-carson/more-chaos/merch-3-2',
          'ken-carson/more-chaos/merch-3-3',
          'ken-carson/more-chaos/merch-3-4',
          'ken-carson/more-chaos/merch-3-5',
          'ken-carson/more-chaos/merch-3-6',
          'ken-carson/more-chaos/merch-3-7',
          'ken-carson/more-chaos/merch-3-8',
          'ken-carson/more-chaos/merch-3-9',
          'ken-carson/more-chaos/merch-3-10',
          'ken-carson/more-chaos/merch-3-11',
          'ken-carson/more-chaos/merch-3-12',
          'ken-carson/more-chaos/merch-3-13',
          'ken-carson/more-chaos/merch-3-14',
          'ken-carson/more-chaos/merch-3-15',
          'ken-carson/more-chaos/merch-3-16',
          'ken-carson/more-chaos/merch-3-17',
          'ken-carson/more-chaos/merch-3-18',
          'ken-carson/more-chaos/merch-3-19',
          'ken-carson/more-chaos/merch-3-20',
        ],
        [
          'ken-carson/more-chaos/merch-4-1',
          'ken-carson/more-chaos/merch-4-2',
          'ken-carson/more-chaos/merch-4-3',
        ],
        [
          'ken-carson/more-chaos/giveaways-1-1',
          'ken-carson/more-chaos/giveaways-1-2',
          'ken-carson/more-chaos/giveaways-1-3',
        ],
        [
          'ken-carson/more-chaos/giveaways-2',
        ],
        [
          'ken-carson/more-chaos/giveaways-3-1',
          'ken-carson/more-chaos/giveaways-3-2',
          'ken-carson/more-chaos/giveaways-3-3',
          'ken-carson/more-chaos/giveaways-3-4',
          'ken-carson/more-chaos/giveaways-3-5',
          'ken-carson/more-chaos/giveaways-3-6',
        ],
        [
          'ken-carson/more-chaos/giveaways-4-1',
          'ken-carson/more-chaos/giveaways-4-2',
          'ken-carson/more-chaos/giveaways-4-3',
          'ken-carson/more-chaos/giveaways-4-4',
        ],
        [
          'ken-carson/more-chaos/giveaways-5-1',
          'ken-carson/more-chaos/giveaways-5-2',
          'ken-carson/more-chaos/giveaways-5-3',
          'ken-carson/more-chaos/giveaways-5-4',
        ],
        [
          'ken-carson/more-chaos/3-1',
          'ken-carson/more-chaos/3-2',
          'ken-carson/more-chaos/3-3',
        ],
        [
          'ken-carson/more-chaos/4',
        ],
      ]],
      ['A Great Chaos', [
        [
          'ken-carson/a-great-chaos/merch-1-1',
          'ken-carson/a-great-chaos/merch-1-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-2-1',
          'ken-carson/a-great-chaos/merch-2-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-3-1',
          'ken-carson/a-great-chaos/merch-3-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-4-1',
          'ken-carson/a-great-chaos/merch-4-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-5-1',
          'ken-carson/a-great-chaos/merch-5-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-6-1',
          'ken-carson/a-great-chaos/merch-6-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-7-1',
          'ken-carson/a-great-chaos/merch-7-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-8-1',
          'ken-carson/a-great-chaos/merch-8-2',
        ],
        [
          'ken-carson/a-great-chaos/merch-9-1',
          'ken-carson/a-great-chaos/merch-9-2',
          'ken-carson/a-great-chaos/merch-9-3',
          'ken-carson/a-great-chaos/merch-9-4',
          'ken-carson/a-great-chaos/merch-9-5',
          'ken-carson/a-great-chaos/merch-9-6',
        ],
        [
          'ken-carson/a-great-chaos/giveaway-1',
          'ken-carson/a-great-chaos/giveaway-2',
          'ken-carson/a-great-chaos/giveaway-3',
          'ken-carson/a-great-chaos/giveaway-4',
          'ken-carson/a-great-chaos/giveaway-5',
          'ken-carson/a-great-chaos/giveaway-6',
        ],
        [
          'ken-carson/a-great-chaos/3-1',
          'ken-carson/a-great-chaos/3-2',
          'ken-carson/a-great-chaos/3-3',
          'ken-carson/a-great-chaos/3-4',
        ],
      ]],
      ['X', [
        [
          'ken-carson/x/merch-1-1',
          'ken-carson/x/merch-1-2',
        ],
        [
          'ken-carson/x/merch-2-1',
          'ken-carson/x/merch-2-2',
        ],
        [
          'ken-carson/x/merch-3-1',
          'ken-carson/x/merch-3-2',
        ],
        [
          'ken-carson/x/merch-4-1',
          'ken-carson/x/merch-4-2',
        ],
        [
          'ken-carson/x/giveaways-1-1',
          'ken-carson/x/giveaways-1-2',
        ],
        [
          'ken-carson/x/giveaways-2-1',
          'ken-carson/x/giveaways-2-2',
        ],
        [
          'ken-carson/x/giveaways-3-1',
          'ken-carson/x/giveaways-3-2',
          'ken-carson/x/giveaways-3-3',
          'ken-carson/x/giveaways-3-4',
          'ken-carson/x/giveaways-3-5',
          'ken-carson/x/giveaways-3-6',
        ],
        [
          'ken-carson/x/giveaways-4-1',
          'ken-carson/x/giveaways-4-2',
          'ken-carson/x/giveaways-4-3',
          'ken-carson/x/giveaways-4-4',
          'ken-carson/x/giveaways-4-5',
          'ken-carson/x/giveaways-4-6',
        ],
        [
          'ken-carson/x/3-1',
          'ken-carson/x/3-2',
        ],
      ]],
      ['Project X', [
        [
          'ken-carson/project-x/1',
          'ken-carson/project-x/2',
          'ken-carson/project-x/3',
          'ken-carson/project-x/4',
          'ken-carson/project-x/5',
          'ken-carson/project-x/6',
          'ken-carson/project-x/7',
          'ken-carson/project-x/8',
          'ken-carson/project-x/9',
        ],
      ]],
      ['Antagonist 2.0 Tour', [
        [
          'ken-carson/antagonist-2-0-tour/1-1',
          'ken-carson/antagonist-2-0-tour/1-2',
          'ken-carson/antagonist-2-0-tour/1-3',
          'ken-carson/antagonist-2-0-tour/1-4',
          'ken-carson/antagonist-2-0-tour/1-5',
          'ken-carson/antagonist-2-0-tour/1-6',
          'ken-carson/antagonist-2-0-tour/1-7',
          'ken-carson/antagonist-2-0-tour/1-8',
        ],
        [
          'ken-carson/antagonist-2-0-tour/2-1',
          'ken-carson/antagonist-2-0-tour/2-2',
          'ken-carson/antagonist-2-0-tour/2-3',
          'ken-carson/antagonist-2-0-tour/2-4',
          'ken-carson/antagonist-2-0-tour/2-5',
          'ken-carson/antagonist-2-0-tour/2-6',
          'ken-carson/antagonist-2-0-tour/2-7',
          'ken-carson/antagonist-2-0-tour/2-8',
        ],
      ]],
      ['Other', [
        [
          'ken-carson/other/1-1',
          'ken-carson/other/1-2',
        ],
        [
          'ken-carson/other/2',
        ],
      ]],
    ]],
    ['design-opium', 'Opium', [
      ['', [
        [
          'opium/1',
        ],
        [
          'opium/2',
        ],
      ]],
    ]],
    ['design-pierre-bourne', 'Pi\'erre Bourne', [
      ['Made In Paris', [
        [
          'pierre-bourne/made-in-paris/1',
          'pierre-bourne/made-in-paris/2',
          'pierre-bourne/made-in-paris/3',
          'pierre-bourne/made-in-paris/4',
        ],
      ]],
      ['Grails', [
        [
          'pierre-bourne/grails/merch-1-1',
          'pierre-bourne/grails/merch-1-2',
        ],
        [
          'pierre-bourne/grails/merch-2-1',
          'pierre-bourne/grails/merch-2-2',
        ],
        [
          'pierre-bourne/grails/giveaway-1',
          'pierre-bourne/grails/giveaway-2',
          'pierre-bourne/grails/giveaway-3',
          'pierre-bourne/grails/giveaway-4',
          'pierre-bourne/grails/giveaway-5',
          'pierre-bourne/grails/giveaway-6',
          'pierre-bourne/grails/giveaway-7',
          'pierre-bourne/grails/giveaway-8',
          'pierre-bourne/grails/giveaway-9',
          'pierre-bourne/grails/giveaway-10',
        ],
      ]],
      ['Good Movie', [
        [
          'pierre-bourne/good-movie/1',
          'pierre-bourne/good-movie/2',
        ],
      ]],
      ['Yo!88', [
        [
          'pierre-bourne/yo-88/1',
          'pierre-bourne/yo-88/2',
        ],
      ]],
      ['The Life Of Pi\'erre 4', [
        [
          'pierre-bourne/the-life-of-pierre-4/1',
          'pierre-bourne/the-life-of-pierre-4/2',
          'pierre-bourne/the-life-of-pierre-4/3',
        ],
      ]],
      ['Other', [
        [
          'pierre-bourne/other/1',
        ],
      ]],
    ]],
    ['design-rema', 'Rema', [
      ['E-Mortal Boy', [
        [
          'rema/e-mortal-boy/1',
          'rema/e-mortal-boy/2',
          'rema/e-mortal-boy/3',
        ],
      ]],
      ['Rave & Roses (Ultra)', [
        [
          'rema/rave-roses-ultra/1',
          'rema/rave-roses-ultra/2',
        ],
      ]],
      ['Other', [
        [
          'rema/other/1',
        ],
      ]],
    ]],
    ['design-untiljapan', 'untiljapan', [
      ['Other', [
        [
          'untiljapan/other/1',
        ],
      ]],
    ]],
    ['design-winners-circle-music', 'Winners Circle Music', [
      ['', [
        [
          'winners-circle-music/1',
        ],
      ]],
    ]],
  ];

  // Decks are grouped by company, the way designs are by artist. Each deck is one box, shown one slide at a time.
  const slides = (deck, count) => Array.from({ length: count }, (_, i) => 'decks/' + deck + '/' + (i + 1));
  const decks = [
    ['deck-interscope', 'Interscope', [['', [slides('fan-community', 19), slides('kidd-punx', 15)]]]],
  ];

  const SECTIONS = ['work', 'design', 'decks'];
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

  // The small file is 480 pixels, so anything shown bigger than that needs the full one.
  const fileFor = (img, file) => (img.offsetWidth * devicePixelRatio > 480 ? 'design/' : 'design/small/') + file + '.webp';

  // Loads a design out of sight, then swaps it in, unless the square has moved on by then.
  function swapIn(img, file) {
    const pre = new Image();
    pre.onload = () => {
      if (img.dataset.src !== 'design/' + file + '.webp') return;
      img.src = pre.src;
    };
    pre.src = fileFor(img, file);
  }

  // Designs load in the background while their tab is hidden and has no size yet,
  // so each one picks its sharp file when it is about to scroll into view.
  const sharpener = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    const file = target.dataset.src.slice('design/'.length, -'.webp'.length);
    if (!target.src.endsWith('/' + fileFor(target, file))) swapIn(target, file);
  }), { rootMargin: '200% 0px' });

  let lastSet = null;

  // Full screen moves through one tab's images, never from the designs into the decks.
  const galleries = { design: [], decks: [] };
  [['design', design], ['decks', decks]].forEach(([section, groups]) => groups.forEach(([id, artist, eras]) => {
    const gallery = galleries[section];
    const group = document.createElement('div');
    group.id = id;
    group.className = 'design-group href-section';
    const heading = document.createElement('h3');
    heading.className = 'exp-group';
    heading.textContent = artist;
    group.appendChild(heading);
    document.getElementById(section + 'box').appendChild(group);

    // Artists and eras take no room until they start loading, so the
    // page can't be scrolled into empty space below what has come in.
    group.style.display = 'none';
    eras.forEach(([name, sets]) => {
      const era = document.createElement('div');
      era.className = 'design-era';
      era.style.display = 'none';
      const grid = document.createElement('div');
      grid.className = 'design-grid';
      if (name) {
        const title = document.createElement('h4');
        title.className = 'era-name';
        title.textContent = name;
        era.appendChild(title);
      }
      era.appendChild(grid);
      group.appendChild(era);
      sets.forEach((files, s) => {
        const set = document.createElement('div');
        grid.appendChild(set);
        const label = [artist, name, sets.length > 1 && (s + 1) + ' of ' + sets.length].filter(Boolean).join(', ');
        const img = zoomableImage('design/' + files[0] + '.webp', label);
        const start = gallery.length;
        files.forEach(file => gallery.push('design/' + file + '.webp'));
        img.dataset.index = start;
        set.appendChild(img);
        queueLoad(section, 'image', done => {
          group.style.display = era.style.display = '';
          img.addEventListener('load', () => sharpener.observe(img), { once: true });
          loadImage(img, done, 'design/small/' + files[0] + '.webp');
        });
        if (files.length === 1) return;

        // A set shows one design at a time, with its place in the set underneath,
        // between the same arrows the full-screen view uses.
        const caption = document.createElement('div');
        caption.className = 'set-caption';
        const count = document.createElement('span');
        let at = 0;
        const step = by => (at + by + files.length) % files.length;
        const show = () => {
          count.textContent = (at + 1) + ' / ' + files.length;
          img.alt = label + ', design ' + (at + 1) + ' of ' + files.length;
        };
        show();
        const [back, next] = [['lb-prev', 'Previous', -1], ['lb-next', 'Next', 1]].map(([arrow, spoken, by]) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.tabIndex = -1;
          btn.className = 'set-btn';
          btn.innerHTML = document.getElementById(arrow).innerHTML;
          btn.setAttribute('aria-label', spoken + ' design in this set');
          const warmUp = () => { new Image().src = fileFor(img, files[step(by)]); };
          btn.addEventListener('pointerenter', warmUp);
          btn.addEventListener('click', () => {
            at = step(by);
            lastSet = set;
            img.dataset.index = start + at;
            img.dataset.src = 'design/' + files[at] + '.webp';
            show();
            swapIn(img, files[at]);
            warmUp();
          });
          return btn;
        });
        caption.append(back, count, next);
        set.appendChild(caption);

        // Swiping sideways steps the set, as in the full-screen view. Up and down still scrolls the page.
        set.classList.add('swipes');
        let from = null;
        set.addEventListener('touchstart', e => {
          const zoomed = window.visualViewport && visualViewport.scale > 1.01;
          from = e.touches.length === 1 && !zoomed ? e.touches[0] : null;
        }, { passive: true });
        set.addEventListener('touchcancel', () => { from = null; }, { passive: true });
        set.addEventListener('touchend', e => {
          if (!from) return;
          const dx = e.changedTouches[0].clientX - from.clientX;
          const dy = e.changedTouches[0].clientY - from.clientY;
          from = null;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : back).click();
        }, { passive: true });
      });
    });
  }));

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
    lbList = galleries[current];
    lbIndex = Number(trigger.dataset.index);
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
    document.querySelectorAll('.design-group,.design-era').forEach(box => { box.style.display = ''; });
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
    fitSidebar();
  }

  // Fades the sidebar's edges wherever there's more to scroll to.
  const scrollers = document.querySelectorAll('.header-top, .sub-btns');
  function fadeSidebar() {
    scrollers.forEach(el => {
      const below = el.scrollHeight - el.clientHeight - el.scrollTop;
      const scrolls = getComputedStyle(el).overflowY === 'auto';
      el.style.setProperty('--above', (scrolls ? Math.min(32, Math.max(0, el.scrollTop)) : 0) + 'px');
      el.style.setProperty('--below', (scrolls ? Math.min(32, Math.max(0, below)) : 0) + 'px');
    });
  }
  scrollers.forEach(el => el.addEventListener('scroll', fadeSidebar, { passive: true }));

  // When a list is too long for the window, it stops partway through a name, so it's clear there's more.
  function fitSidebar() {
    scrollers.forEach(el => {
      const at = el.scrollTop;
      el.style.maxHeight = '';
      const room = el.clientHeight;
      if (getComputedStyle(el).overflowY === 'auto' && el.scrollHeight - room > 1) {
        const top = el.getBoundingClientRect().top - el.scrollTop;
        let stop = 0;
        el.querySelectorAll('.btn').forEach(btn => {
          const box = btn.getBoundingClientRect();
          const line = parseFloat(getComputedStyle(btn).lineHeight);
          // Capitals are 15px tall, in the middle of each line.
          for (let y = box.top - top + (line - 15) / 2 + 13; y < box.bottom - top; y += line) {
            if (y <= room) stop = Math.max(stop, y);
          }
        });
        if (stop) el.style.maxHeight = stop + 'px';
      }
      el.scrollTop = at;
    });
    fadeSidebar();
  }
  window.addEventListener('resize', fitSidebar);
  document.fonts.ready.then(fitSidebar);
  fitSidebar();

  // Scrolling over the sidebar never moves the page, even when the list is at its end or fits whole.
  document.querySelector('.header').addEventListener('wheel', e => {
    if (e.ctrlKey) return; // pinch to zoom
    const canMove = [...scrollers].some(el => el.contains(e.target)
      && getComputedStyle(el).overflowY === 'auto'
      && (e.deltaY < 0 ? el.scrollTop > 0 : el.scrollHeight - el.clientHeight - el.scrollTop > 1));
    if (!canMove && e.cancelable) e.preventDefault();
  }, { passive: false });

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

  // The set the arrow keys step through: the one under the mouse, or else the last one
  // used if it's still on screen, or else the first one on screen.
  function setForKeys() {
    const hovered = document.querySelector('.design-grid > :hover');
    if (hovered) return hovered.querySelector('.set-btn') && hovered;
    const onScreen = set => {
      const { top, height } = set.firstChild.getBoundingClientRect();
      return height > 0 && top + height / 2 > 0 && top + height / 2 < innerHeight;
    };
    if (lastSet && onScreen(lastSet)) return lastSet;
    return [...document.querySelectorAll('.design-grid > :has(.set-btn)')].find(onScreen);
  }

  document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.design img')) {
      e.preventDefault();
      openLightbox(e.target);
    } else if (lbIsOpen()) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') lbNav(-1);
      else if (e.key === 'ArrowRight') lbNav(1);
    } else if (navOpen) {
      if (e.key === 'Escape') closeNav();
    } else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !lbBusy && !(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)) {
      e.preventDefault();
      const set = setForKeys();
      if (set) set.querySelectorAll('.set-btn')[e.key === 'ArrowLeft' ? 0 : 1].click();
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

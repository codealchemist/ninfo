export const en = {
  common: {
    macros: {
      protein: 'Protein',
      carbs: 'Carbs',
      fat: 'Fat',
      fiber: 'Fiber',
      calories: 'Calories'
    },
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    copyLink: 'Copy link',
    loadingYourData: 'Loading your data…',
    refreshingData: 'Refreshing…'
  },

  welcome: {
    tagline:
      "Turn your daily food log into a real nutrition dashboard — today's meals, macro trends, and AI-assisted insights.",
    features: {
      local: 'Parsed entirely in your browser — nothing is ever uploaded',
      liveSheet: 'Link a live Google Sheet and refresh it in one click',
      breakdowns:
        'Macro, fat-quality, and glycemic-risk breakdowns — not just calories'
    },
    continueWithData: 'Continue with your data',
    uploadedAt: '{{fileName}} — uploaded {{date}}',
    continueLinkedSheetDefault: 'Continue with linked sheet',
    lastLoaded: 'Last loaded {{date}} — will re-fetch the latest data',
    renameAria: 'Rename this sheet',
    renameTitle: 'Rename',
    removeAria: 'Remove this sheet',
    removeTitle: 'Remove',
    namePlaceholder: 'Name this sheet',
    tryDemo: 'Try the demo',
    tryDemoDesc:
      'Explore every report with a bundled sample dataset — no account needed.',
    uploadCsv: 'Upload your CSV',
    uploadCsvDesc:
      'Export your spreadsheet\'s "Registro" tab as CSV and drop it here — parsed entirely in your browser, never uploaded anywhere.',
    importFromLink: 'Import from a shared link',
    importFromLinkDesc:
      'Paste your spreadsheet\'s link: from the browser\'s address bar, or from the Drive or Sheets app (Share → Copy link). We read its "Registro" tab. The sheet must be shared as "Anyone with the link can view" — we\'ll re-fetch it fresh each time you come back, no login needed.',
    urlPlaceholder: 'https://docs.google.com/spreadsheets/d/...',
    import: 'Import',
    addAsNewSheet: 'Add as a new sheet',
    replacePrefix: 'Replace: ',
    sheetFromDate: 'sheet from {{date}}',
    nameOptionalPlaceholder: 'Name this sheet (optional)',
    downloadSample: 'Download sample spreadsheet',
    downloadSampleDesc:
      'No data yet? Grab a template with the right tabs and columns, fill in your own meals, then export its "Registro" tab as CSV and upload it above.',
    signInGoogle: 'Sign in with Google',
    signInGoogleDesc:
      'Connect your companion spreadsheet for reports that stay live. Coming soon.',
    comingSoon: 'Coming soon',
    githubAria: 'View source on GitHub',
    githubTitle: 'View source on GitHub',
    websiteAria: "Developer's website",
    websiteTitle: "Visit the developer's website"
  },

  topBar: {
    backToWelcome: 'Back to welcome',
    modeLabels: {
      demo: 'Demo',
      upload: 'Snapshot',
      sheetLink: 'Linked',
      google: 'Live'
    },
    nav: {
      today: 'Latest',
      timeline: 'Timeline',
      bia: 'BIA',
      weight: 'Weight',
      liquids: 'Liquids',
      report: 'Report',
      foodCheck: 'Check'
    },
    refreshTitle: 'Re-fetch the latest data from the linked sheet',
    refresh: 'Refresh',
    shareTitle: 'Share a link or QR code that opens this spreadsheet directly in Ninfo',
    share: 'Share',
    startOver: 'Start over',
    clearDateAria: 'Back to today'
  },

  mobileMenu: {
    openAria: 'Menu',
    installApp: 'Install app',
    installAppTitle: 'Install Ninfo on this device'
  },

  dateNavigator: {
    previousDay: 'Previous day',
    nextDay: 'Next day',
    jumpToLatest: 'Jump to latest',
    pickDate: 'Pick a date'
  },

  shareModal: {
    title: 'Share this spreadsheet',
    hint: 'Send the link, or point a phone camera at the code, to open it directly in Ninfo.',
    copy: 'Copy',
    copied: 'Copied!',
    qrAria: 'QR code'
  },

  today: {
    tabSummary: 'Summary',
    tabVs: 'vs.',
    tabSources: 'Sources',
    macroNutrientsTitle: 'Macro nutrients',
    macroView: {
      ariaLabel: 'Switch macro view',
      macros: 'Macros',
      macrosTitle: 'Grams for the day (kcal for calories)',
      perKg: 'Per body weight',
      perKgTitle: 'Grams for the day, per kg of body weight',
      kcalPct: 'Kcal %',
      kcalPctTitle: 'Share of the day\'s total calories that comes from that macro',
      noWeightData: 'No body-weight data for this day.'
    },
    currentDayVsTitle: 'Current day vs.',
    vsYesterday: 'vs. yesterday',
    vsWeek: 'vs. week',
    vsMonth: 'vs. month',
    compareYesterday: 'Yesterday',
    compareWeek: 'Week',
    compareMonth: 'Month',
    medianHint: 'Week and month values are the median for that period.',
    vsGoal: 'vs goal',
    pctOver: '+{{pct}}%',
    pctMissing: '-{{pct}}%',
    toggleRingBadgeAria: 'Switch between percent and value',
    showRingDetailsAria: 'Show macro details',
    showRingDetailsTitle: 'Show goal and difference for each macro',
    hideRingDetailsAria: 'Hide macro details',
    hideRingDetailsTitle: 'Hide goal and difference for each macro',
    topSources: 'Top sources',
    topSourceLine: '{{food}} — {{amount}} ({{pct}}%)',
    warningsButtonAria: 'Show nutrition warnings',
    warningsTitle: 'Warnings',
    warnings: {
      saturatedFat: {
        stamp: 'High saturated fat',
        body: "Today's unsaturated:saturated fat ratio is {{ratio}}, below the {{threshold}}:1 target. Saturated fat ({{grams}}g) is {{pct}}% of today's fat."
      },
      transFat: {
        stamp: 'Trans fat',
        body: 'Today includes {{grams}}g of trans/"Tóx" fat. Guidance treats any amount of trans fat as unsafe.'
      },
      glucoseSpike: {
        stamp: 'Glucose spike risk',
        body: 'Today gets {{pct}}% of its calories from carbs, with too little protein or fat (under {{minProtein}}g / {{minFat}}g) to slow absorption. Carb-heavy days like this can spike blood sugar.'
      }
    },
    copyFoodListAria: 'Copy food list',
    copyFoodListTitle: "Copy the day's food list as text",
    copySummaryTextAria: 'Copy day summary as text',
    copySummaryTextTitle: 'Copy the day summary as text',
    copySummaryImageAria: 'Copy day summary as image',
    copySummaryImageTitle: 'Copy the day summary as an image',
    foodLogTitle: 'Food log — {{date}}',
    summaryTitle: 'Day summary — {{date}}',
    ofGoal: '/ {{goal}}{{unit}} goal',
    waterIntake: 'Water intake',
    mtorc1Pulses_one: 'mTORC1 pulse',
    mtorc1Pulses_other: 'mTORC1 pulses',
    mtorc1PulsesTitle: 'Likely full mTORC1 activations (muscle protein synthesis pulses) today. Aim for {{target}}–4, at least 3 h apart.'
  },

  foodTracker: {
    title: 'Food tracker',
    addPlaceholder: 'Add a food eaten in the last {{days}} days',
    empty: 'Pick foods above to see how often you eat them and how much they contribute.',
    period: '{{start}} – {{end}}',
    periodAll: 'Everything logged up to {{end}}',
    shareHint: "% = median share of the day's macros it supplied, across the period's logged days",
    timesUnit_one: 'time',
    timesUnit_other: 'times',
    notEaten: 'Not eaten in this period',
    remove: 'Stop tracking {{food}}',
    removeConfirm: 'Stop tracking {{food}}?',
    removeAction: 'Remove',
    cancel: 'Cancel',
    copyAllText: 'Copy all food cards as text',
    copyAllImage: 'Copy all food cards as an image',
    copyText: 'Copy {{food}} as text',
    copyImage: 'Copy {{food}} as an image',
    showDays: '{{food}}: show the days it was eaten',
    daysHint: 'Click for days →',
    summaryHint: '← Click for summary',
    showSummary: '{{food}}: back to the summary'
  },

  fasting: {
    title: 'Currently fasting',
    noEntriesTodayTitle: "You haven't logged anything today yet",
    fastingFor: 'Fasting for',
    lastMealLabel: 'Last meal: {{date}} at {{time}}',
    textHeading: 'Fasting for {{elapsed}} — last meal: {{date}} at {{time}}',
    lastMealTitle: 'Last meal — {{date}}, {{time}}',
    copyFoodListAria: 'Copy food list',
    copyFoodListTitle: 'Copy the food list (last day or last meal, as selected) as text',
    copySummaryTextAria: 'Copy fasting summary as text',
    copySummaryTextTitle: 'Copy the fasting time and macros as text',
    copyImageAria: 'Copy fasting summary as image',
    copyImageTitle: 'Copy this panel as an image',
    noMealsYet: 'No meals logged yet — once you log your first one, this will track the time since.',
    macrosSectionTitle: 'Macros',
    macroSourceAriaLabel: 'Switch macros source',
    lastDayTab: 'Last day',
    lastMealTab: 'Last meal'
  },

  ai: {
    title: 'AI analysis',
    open: 'Open AI analysis',
    openEmpty: 'AI analysis: ask your AI assistant',
    empty: 'No AI analysis here yet. Ask the AI assistant connected to this browser, for example:',
    copyPrompt: 'Copy prompt',
    recommendations: 'Recommendations',
    estimates: 'AI estimates',
    observations: 'Observations',
    receivedAt: 'From your AI assistant · {{date}}',
    dismiss: 'Remove this analysis',
    copyAs: 'Copy analysis',
    copyFormatTitle: 'Copy this analysis as {{format}}',
    copyFormats: {
      markdown: 'Markdown',
      text: 'Text',
      json: 'JSON'
    },
    table: {
      estimate: 'Estimate',
      value: 'Value',
      note: 'Note'
    },
    priority: {
      high: 'High',
      medium: 'Medium',
      low: 'Low'
    },
    prompt: {
      day: "Use Ninfo's tools to analyze my day {{date}} (micronutrients, fats and mTORC1 pulses), then post your summary and recommendations with show_ai_analysis.",
      meal: "Use Ninfo's get_meal tool to analyze my {{time}} meal on {{date}} (micronutrients, fats and mTORC1), then post your feedback to its card with show_ai_analysis.",
      panel: "Use Ninfo's tools to analyze my {{panel}}, then post your recommendations to that panel with show_ai_analysis."
    },
    panels: {
      timeline_chart: 'macro timeline',
      timeline_medians: 'median macros',
      bia_summary: 'latest bioimpedance results',
      bia_trends: 'bioimpedance trends',
      bia_history: 'bioimpedance history',
      weight_summary: 'latest weight',
      weight_trends: 'weight trend',
      weight_history: 'weight history',
      liquids_summary: 'liquid intake',
      liquids_trends: 'liquid intake trend',
      liquids_history: 'liquid intake history'
    },
    status: {
      ready_one: 'AI assistant connected (WebMCP): {{count}} tool available',
      ready_other: 'AI assistant connected (WebMCP): {{count}} tools available',
      error: 'WebMCP tools could not be registered: {{error}}'
    },
    help: {
      openHint: 'Click for how to use it',
      title: 'AI assistant',
      intro: 'This browser has an AI assistant that can work with Ninfo directly (through WebMCP): it reads your data and shows its analysis right here in the app.',
      errorDetail: 'Your browser supports AI assistants, but Ninfo could not connect to it: {{error}}. Reload the page to try again.',
      canTitle: 'What your assistant can do',
      can: {
        day: 'Read any logged day in full: every meal and food, macros vs your goals, fat quality, glucose-spike risk, fasting and mTORC1 pulses.',
        timeline: 'Read your trends over 7, 30, 90 days or everything, including medians and a single food.',
        body: 'Read your weight, bioimpedance and liquid-intake history.',
        post: 'Show its own analysis on a day, a meal or any panel: a summary, recommendations, and estimates the app does not calculate, like micronutrients, detailed fats or a refined mTORC1 estimate.'
      },
      needsSheet: 'Weight, bioimpedance and liquids are only available when your data comes from a linked Google Sheet.',
      whereTitle: 'Where its analysis appears',
      where: {
        meal: 'Meal cards: the ✨ icon in the card header flips the card to the analysis.',
        day: 'Today: the ✨ icon next to the mTORC1 count opens the day analysis.',
        panels: 'Timeline, BIA, Weight and Liquids: each panel has its own ✨ icon next to its title.',
        dot: 'A dot on the icon means there is new analysis. Analysis is kept in this browser until you remove it.'
      },
      tryTitle: 'Try asking',
      examples: {
        day: "Use Ninfo's get_day tool to analyze my latest day, then post your summary and recommendations with show_ai_analysis.",
        meal: "Use Ninfo's tools to look at each meal I ate today, estimate micronutrients and mTORC1 pulses, and post feedback to each meal card with show_ai_analysis.",
        timeline: "Use Ninfo's get_timeline tool to review my last 30 days, then post what I should change to the median macros panel with show_ai_analysis.",
        body: "Use Ninfo's tools to compare my weight and bioimpedance trends with my protein intake, then post your conclusions to those panels with show_ai_analysis."
      },
      browsersTitle: 'Where it works',
      browsers: {
        chatgpt: 'ChatGPT desktop and its in-app browser: no setup needed.',
        chrome: 'Chrome 149 or newer with the WebMCP flag enabled (chrome://flags/#enable-webmcp-testing).',
        edge: 'Edge 150 or newer.',
        others: 'Firefox and Safari do not support it yet; Ninfo works the same there, just without the assistant.'
      },
      privacyTitle: 'Privacy',
      privacy: 'What your assistant reads from Ninfo is sent to that assistant\'s provider, as with anything else you share with it. Its analysis is plain text, stored only in this browser for each data source; remove any of it from its panel.',
      toolsLabel: 'Tools available to the assistant:'
    }
  },

  timeline: {
    title: 'Macro-nutrient timeline',
    hint: 'Click a day to open its details.',
    copyImageAria: 'Copy chart as image',
    copyImageTitle: 'Copy chart as an image',
    copyMedianImageAria: 'Copy median macros as image',
    copyMedianImageTitle: 'Copy the median macros as an image',
    exitFullscreen: 'Exit fullscreen',
    viewFullscreen: 'View fullscreen',
    all: 'All',
    rangeDays: '{{count}}d',
    fasting: {
      title: 'Fasting time',
      hint: 'The fast before each day\'s first meal. Median: {{median}}. Click a day to open it.',
      copyImageAria: 'Copy fasting chart as image',
      copyImageTitle: 'Copy the fasting chart as an image'
    },
    medianTitle: 'Median macros',
    medianHint: 'Median value for the selected range',
    medianView: {
      ariaLabel: 'Switch macro view',
      macros: 'Macros',
      macrosTitle: 'Median grams per day (kcal for calories)',
      perKg: 'Per body weight',
      perKgTitle: 'Median grams per day, per kg of median body weight for this period',
      kcalPct: 'Kcal %',
      kcalPctTitle: 'Share of the period\'s total median calories that comes from that macro',
      noWeightData: 'No body-weight data for this period.'
    },
    scrubberAria: 'Scrub through the timeline',
    linkRangeTitle: 'Sync range with the timeline chart',
    unlinkRangeTitle: 'Use an independent range for this panel',
    skipLastDay: 'Skip last day',
    skipLastDayTitle: 'Skip the last day, which may still be incomplete',
    searchFoodPlaceholder: 'Search a food…',
    clearFoodFilter: 'Clear food filter',
    foodFilterHint: 'Showing "{{food}}" only. Click a day to open its details.',
    metrics: {
      foodGrams: 'Food intake',
      foodGramsFor: '"{{food}}" per day',
      proteinPerKg: 'Protein/kg',
      proteinPerKgTitle: 'Median protein per day, per kg of median body weight, for this period',
      fasting: 'Fasting time',
      water: 'Water intake',
      mtorc1: 'mTORC1',
      mtorc1Title: 'Median likely full mTORC1 activations (muscle protein synthesis pulses) per day for this period. 3–4 spaced at least 3 h apart is a common target.'
    }
  },

  bia: {
    title: 'Bioimpedancia',
    needsLinkedSheet:
      'This report reads the "Bioimpedancia" tab from a linked Google Sheet. ',
    importLink: 'Import one from a shared link',
    toSeeIt: ' to see it.',
    termsButton: 'Terms',
    termsTitle: 'What do these terms mean?',
    refresh: 'Refresh',
    refreshTitle: 'Re-fetch the latest measurements',
    loading: 'Loading measurements…',
    noMeasurements: 'No measurements found in the Bioimpedancia tab yet.',
    latestMeasurement: 'Latest measurement: {{date}}',
    vsPrevious: 'vs. previous',
    trends: 'Trends',
    copyTrendsImageAria: 'Copy trends as image',
    copyTrendsImageTitle: 'Copy the trends as an image',
    notEnoughForDiff: 'Not enough measurements yet for a diff.',
    history: 'History',
    table: {
      date: 'Date',
      weight: 'Weight',
      bodyFat: 'Body fat',
      visceralFat: 'Visceral fat',
      muscleMass: 'Muscle mass',
      bmi: 'BMI',
      notes: 'Notes'
    },
    metrics: {
      weight: 'Weight',
      bodyFat: 'Body fat',
      visceralFat: 'Visceral fat',
      muscleMass: 'Muscle mass',
      bmi: 'BMI'
    },
    unitToggle: {
      pct: '%',
      kg: 'kg'
    },
    diffToggle: {
      value: 'Value',
      diff: 'Diff'
    },
    glossaryTitle: 'Bioimpedancia terms',
    glossary: {
      peso: {
        term: 'Peso',
        name: 'Weight',
        description: 'Total body weight, in kilograms.'
      },
      cgt: {
        term: 'CGT',
        name: 'Grasa Corporal Total',
        description:
          'Total body fat, as a percentage of body weight (with its kg equivalent alongside).'
      },
      gv: {
        term: 'GV',
        name: 'Grasa Visceral',
        description:
          "Visceral fat rating — fat stored around internal organs, on the scale's own index. Lower is generally better."
      },
      mm: {
        term: 'MM%',
        name: 'Masa Muscular',
        description:
          'Muscle mass, as a percentage of body weight (with its kg equivalent alongside).'
      },
      imc: {
        term: 'IMC',
        name: 'Índice de Masa Corporal',
        description:
          'Body Mass Index — weight relative to height². A general indicator, less accurate for very muscular builds.'
      }
    }
  },

  weight: {
    title: 'Weight',
    needsLinkedSheet:
      'This report reads the "Peso" tab from a linked Google Sheet. ',
    refreshTitle: 'Re-fetch the latest measurements',
    loading: 'Loading measurements…',
    noMeasurements: 'No measurements found in the Peso tab yet.',
    latestMeasurement: 'Latest measurement: {{date}}',
    metrics: {
      weight: 'Weight',
      median: 'Median',
      max: 'Max',
      min: 'Min'
    },
    periods: {
      oneMonth: 'vs. 1 month ago',
      threeMonths: 'vs. 3 months ago',
      sixMonths: 'vs. 6 months ago',
      oneYear: 'vs. 1 year ago'
    }
  },

  liquid: {
    title: 'Liquids',
    needsLinkedSheet:
      'This report reads the "Líquido" tab from a linked Google Sheet. ',
    refreshTitle: 'Re-fetch the latest entries',
    copySummaryImageAria: 'Copy liquids summary as image',
    copySummaryImageTitle: 'Copy the liquids summary as an image',
    loading: 'Loading entries…',
    noMeasurements: 'No entries found in the Líquido tab yet.',
    latestDay: 'Latest day: {{date}} — {{total}} ml',
    sources: 'Sources',
    metrics: {
      dailyTotal: 'Daily total',
      median: 'Median',
      max: 'Max',
      min: 'Min'
    },
    table: {
      time: 'Time',
      duration: 'Duration',
      type: 'Type',
      amount: 'Amount'
    }
  },

  report: {
    title: 'Global report',
    description: 'Generate a single-page PDF covering your overall trends — the median-macros summary, and body composition, weight, and liquid intake, where a linked sheet provides them.',
    generateButton: 'Download PDF report',
    generating: 'Generating…',
    generateFailed: 'Could not generate the report. Please try again.',
    generatedAt: 'Generated {{date}}',
    biaTitle: 'BIA',
    medianRangeHint: 'Median across the last {{count}} logged days',
    noData: 'No meals logged yet.'
  },

  meals: {
    timelineStrip: {
      empty: 'No meals logged for this day.',
      heading: 'Meals by time',
      prevMeal: 'Previous meal',
      nextMeal: 'Next meal'
    },
    warningsButtonAria: 'Show nutrition warnings',
    warningsTitle: 'Warnings',
    warnings: {
      saturatedFat: {
        stamp: 'High saturated fat',
        body: "This meal's unsaturated:saturated fat ratio is {{ratio}}, below the {{threshold}}:1 target. Saturated fat ({{grams}}g) is {{pct}}% of its fat."
      },
      transFat: {
        stamp: 'Trans fat',
        body: 'This meal has {{grams}}g of trans/"Tóx" fat. Guidance treats any amount of trans fat as unsafe.'
      },
      glucoseSpike: {
        stamp: 'Glucose spike risk',
        body: 'This meal gets {{pct}}% of its calories from carbs, with too little protein or fat (under {{minProtein}}g / {{minFat}}g) to slow absorption. Carb-heavy meals like this can spike blood sugar.'
      }
    },
    table: {
      food: 'Food',
      copyAria: 'Copy meal details',
      copySelectedTitle: 'Copy selected rows',
      copyAllTitle: 'Copy meal details',
      maximizeAria: 'Maximize',
      backToSummaryAria: 'Back to summary',
      restoreAria: 'Restore',
      detailsHeading: '{{time}} — food details',
      selectedSuffix: '{{count}} selected',
      selectedItems_one: '{{count}} selected item from meal at {{time}}',
      selectedItems_other: '{{count}} selected items from meal at {{time}}',
      itemsAtMeal_one: 'Meal at {{time}} — {{count}} item',
      itemsAtMeal_other: 'Meal at {{time}} — {{count}} items',
      showLabelAria_one: 'Nutrition facts for the selected item',
      showLabelAria_other: 'Nutrition facts for the {{count}} selected items'
    },
    nutritionLabel: {
      title: 'Nutrition Facts',
      copyTextAria: 'Copy nutritional info',
      copyTextTitle: 'Copy nutritional info as text',
      copyImageAria: 'Copy nutritional info as image',
      copyImageTitle: 'Copy nutritional info as an image',
      detailsHint: 'Click for food details →',
      itemsCount_one: '{{count}} item',
      itemsCount_other: '{{count}} items',
      totals: 'Totals',
      servingSize: 'Serving size'
    },
    mtorc1: {
      title: 'mTORC1 activation',
      status: {
        full: 'Likely full mTORC1 activation',
        partial: 'Likely partial mTORC1 activation',
        refractory: 'Within the previous pulse',
        none: 'No likely activation'
      },
      meaning: {
        full: "Enough leucine and protein to switch on mTORC1, the muscle's build signal. Synthesis peaks at ~1.5–2 h and fades by ~3 h.",
        partial: 'Enough leucine for a smaller pulse. A bit more dairy, meat, fish or egg protein would likely make it full.',
        refractory: 'Enough protein, but under 3 h since the last pulse: muscle is still "full", so this extends it.',
        none: 'Too little leucine to switch on mTORC1.'
      },
      leucineUnit: 'leucine',
      level: {
        full: 'Full activation',
        strong: 'Strong partial activation',
        weak: 'Weak partial activation',
        refractory: 'Within previous pulse',
        none: 'No activation'
      },
      whyTitle: 'Why',
      gaugeLabel: 'Estimated leucine',
      gaugePartial: 'partial {{grams}} g',
      gaugeFull: 'full {{grams}} g',
      gaugeSincePulse: 'Since the {{time}} pulse',
      gaugeNewPulse: 'new pulse {{hours}} h',
      checks: {
        proteinPerKg: '{{grams}} g protein: a full pulse needs {{needed}} g ({{perKg}} g/kg × {{kg}} kg)',
        proteinFallback: '{{grams}} g protein: a full pulse needs {{needed}} g (no body weight on record)',
        firstOfDay: 'First pulse of the day',
        sincePrevious: '{{duration}} since the {{time}} pulse: a new one needs {{hours}} h',
        merged: 'Counted together with the {{times}} meal (within {{minutes}} min, absorbed as one)'
      },
      sourcesTitle: 'Main leucine sources',
      sourceValue: '≈{{leucine}} g leucine · {{protein}} g protein',
      meaningTitle: 'What it means',
      footnote: "Estimated from each food's protein and source, not measured.",
      copyTextAria: 'Copy mTORC1 details as text',
      copyTextTitle: 'Copy all mTORC1 details (why, meaning, sources) as text',
      copyImageAria: 'Copy mTORC1 summary as image',
      copyImageTitle: 'Copy the mTORC1 summary (level and why) as an image'
    },
    fatSection: {
      saturated: 'Saturated',
      unsaturated: 'Unsaturated',
      trans: 'Trans',
      ratioTitleUnsatSat: 'Unsaturated {{a}}g / Saturated {{b}}g',
      transHint: '{{grams}}g trans'
    }
  },

  dayReview: {
    noGoals:
      'Logged {{calories}} kcal so far today — {{protein}}g protein, {{carbs}}g carbs, {{fat}}g fat, {{fiber}}g fiber.',
    noGoalsHint: 'Set daily goals in your sheet to see progress here.',
    underBudget:
      "You're at {{pct}}% of your calorie goal, with {{delta}} kcal left in today's budget.",
    overBudget:
      "You're at {{pct}}% of your calorie goal, {{delta}} kcal over today's budget.",
    macroSingle: '{{macro}} is at {{pct}}% of goal.',
    macroLeadLag:
      '{{leadMacro}} is leading at {{leadPct}}% of goal, while {{lagMacro}} lags at {{lagPct}}%.'
  },

  foodCheck: {
    title: 'Check',
    needsLinkedSheet: 'This check reads the "Alimentos" tab from a linked Google Sheet. ',
    intro:
      'Each food in your "Alimentos" tab is compared with its closest match in USDA\'s lab-analyzed reference data, and foods whose macros or lipids are off by more than {{threshold}}% are listed below. Source:',
    scope: {
      label: 'Foods',
      days: '{{days}} days',
      all: 'All',
      countRecent: '{{count}} of {{total}} eaten',
      countAll: '{{count}} foods'
    },
    updated: 'Updated {{date}}',
    loading: 'Loading the Alimentos tab…',
    shareHint:
      'Make sure the sheet is shared as "Anyone with the link can view", and that it has an "Alimentos" tab with an Alimento column.',
    refresh: 'Refresh',
    refreshTitle: 'Re-read the Alimentos tab and check it again (USDA data still comes from the local cache)',
    stop: 'Stop',
    stopTitle: 'Stop looking foods up in USDA',
    resume: 'Analyze',
    resumeTitle: 'Look up the foods that haven\'t been matched yet',
    leftToAdjust_one: 'food left to adjust',
    leftToAdjust_other: 'foods left to adjust',
    counts: {
      fixed: '{{count}} fixed',
      ok: '{{count}} OK',
      unmatched: '{{count}} no match',
      ignored: '{{count}} ignored'
    },
    progress: 'Checked {{done}} of {{total}}',
    settings: {
      title: 'Settings',
      apiKey: 'USDA API key',
      apiKeyHint:
        'Without a key, the shared DEMO_KEY allows only about 30 lookups per hour. A free personal key allows 1,000 per hour.',
      devKeyPlaceholder: 'Using USDA_API_KEY from .env',
      apiKeySignup: 'Get a free key',
      decimalSeparator: 'Decimal separator for copied rows',
      decimalSeparatorHint: 'Match your spreadsheet\'s locale (File → Settings) so pasted numbers aren\'t read as text.',
      checkEmptyLipids: 'Also flag empty lipid cells when USDA has a fat profile',
      clearCache: 'Clear cached USDA data',
      cacheCleared: 'Cache cleared',
      method:
        'Macros are compared per 100 g, and calories in kcal per 100 g. Lipids are compared as shares of the food\'s fatty acids: Ω-3 = ALA + EPA + DPA + DHA, Ω-6 = linoleic + arachidonic, Ω-9 = oleic + gondoic + erucic, SCFA = C4, MCFA = C6–C12, LCFA = the rest, and Tóx = trans fats. Differences within rounding (0.1 g, 1 kcal, or 1 point of lipid share) are never flagged. Impact is the largest single-field deviation.'
    },
    filters: {
      search: 'Search foods',
      status: 'Status',
      category: 'Category',
      allCategories: 'All categories',
      statuses: {
        deviates: 'To adjust',
        fixed: 'Fixed',
        ok: 'OK',
        unmatched: 'No match',
        ignored: 'Ignored',
        all: 'All'
      }
    },
    sort: {
      label: 'Sort by',
      sheet: 'Sheet',
      name: 'Name',
      impact: 'Impact',
      intake: 'Intake',
      asc: 'Ascending',
      desc: 'Descending'
    },
    pasteHint:
      'Copy puts the corrected values on your clipboard in the tab\'s column order: just the macros, just the lipids, or the whole row. Each button\'s tooltip names the cell to paste into. Paste with Ctrl/Cmd+Shift+V (values only) to also keep each cell\'s exact number format.',
    empty: 'No foods match these filters.',
    eaten: '{{grams}} g eaten in this period',
    eatenTitle: 'Grams logged in Registro over the last {{days}} days of the log',
    eatenAll: '{{grams}} g eaten in total',
    eatenTitleAll: 'Grams logged in Registro across the whole log',
    rowTitle: 'Row in the Alimentos tab',
    impactTitle: 'Impact: the largest deviation among this food\'s fields',
    autoMatch: 'Auto-matched to',
    manualMatch: 'Matched to',
    noResults: 'USDA found nothing for "{{query}}". Pick a match by hand.',
    noQuery: 'No recognizable food words to search USDA with. Pick a match by hand.',
    pending: 'Waiting to be looked up…',
    ignored: 'Ignored. Not compared, and not counted.',
    skipped: "Skipped: {{category}} dishes aren't looked up automatically. Pick a match by hand to check it.",
    unignore: 'Stop ignoring',
    changeMatch: 'Change match',
    openInUsda: 'Open in USDA FoodData Central',
    table: {
      per100g: 'per 100 g',
      sheet: 'Sheet',
      usda: 'USDA',
      off: 'Off by'
    },
    copyScopes: {
      macros: 'Macros',
      lipids: 'Lipids',
      row: 'Row'
    },
    pasteInto: 'Copy the corrected values. Paste into {{header}}, cell {{cell}}.',
    marksFixed: 'Also marks the food as fixed.',
    copied: 'Copied!',
    markFixed: 'Mark fixed',
    unmarkFixed: 'Unmark fixed',
    picker: {
      title: 'Match "{{name}}"',
      hint: 'Search USDA in English and pick the food this row should be compared with.',
      placeholder: 'e.g. apple raw',
      search: 'Search',
      noResults: 'No results. Try fewer or simpler words.',
      fieldsOff_one: '{{count}} field off (up to {{max}}%)',
      fieldsOff_other: '{{count}} fields off (up to {{max}}%)',
      allWithin: 'All fields within tolerance',
      useAutomatic: 'Use the automatic match',
      ignore: 'Ignore this food'
    },
    errors: {
      badResponse: 'Unexpected response when reading the Alimentos tab.',
      headerNotFound: 'Could not find the Alimentos header row (expected an "Alimento" column in row 1).',
      couldNotReach: "Couldn't reach the Alimentos tab.",
      rateLimited:
        'USDA\'s rate limit was reached. Add a free API key in Settings, or wait an hour and press Analyze. Everything looked up so far is cached.',
      badApiKey: 'USDA rejected the API key. Check it in Settings.',
      usdaHttp: 'USDA FoodData Central returned an error ({{status}}).'
    }
  },

  errors: {
    registroHeaderNotFound:
      'Could not find the Registro header row (expected Fecha/Hora/Alimento columns).',
    bioimpedanciaHeaderNotFound:
      'Could not find the Bioimpedancia header row (expected Fecha/Peso columns).',
    pesoHeaderNotFound:
      'Could not find the Peso header row (expected Fecha/Peso columns).',
    liquidoHeaderNotFound:
      'Could not find the Líquido header row (expected Fecha/.../Líquido columns).',
    fileEmpty: ' The file appears to be empty.',
    foundInstead:
      ' Found instead: "{{preview}}" — check that this is the right tab.',
    shareHintRegistro:
      'Make sure the sheet is shared as "Anyone with the link can view", that it\'s a Google Sheets file (not an uploaded Excel file), and that it has a tab named "Registro".',
    shareHintBioimpedancia:
      'Make sure the sheet is shared as "Anyone with the link can view", and that it has a "Bioimpedancia" tab with Fecha/Peso columns.',
    shareHintPeso:
      'Make sure the sheet is shared as "Anyone with the link can view", and that it has a "Peso" tab with Fecha/Peso columns.',
    shareHintLiquido:
      'Make sure the sheet is shared as "Anyone with the link can view", and that it has a "Líquido" tab with Fecha/Líquido columns.',
    notGoogleSheetLink:
      "That doesn't look like a Google Sheets or Drive link. Copy it from the address bar, or via Share → Copy link in the Drive or Sheets app.",
    couldNotReachSheet: "Couldn't reach that spreadsheet.",
    couldNotReachBioimpedancia: "Couldn't reach the Bioimpedancia tab.",
    couldNotReachPeso: "Couldn't reach the Peso tab.",
    couldNotReachLiquido: "Couldn't reach the Líquido tab.",
    signInPage:
      'Google returned a sign-in page instead of your spreadsheet — this sheet isn\'t actually shared as "Anyone with the link can view" yet (File → Share → General access).',
    httpError: 'Google Sheets returned an error ({{status}}).',
    demoLoadFailed: 'Could not load the demo dataset.'
  }
}

// Fixed texts of the open-source pages, in both languages. The texts of a project
// are in src/content/projecten/<id>.yaml.

const nl = {
    title: 'Open source: Joomla, Magento en AI-tools | HKweb',
    description:
        'Gratis extensies voor Joomla, modules voor Magento en gereedschap voor AI, gemaakt door Hans Kuijpers. Met uitleg, downloads en de laatste versies.',
    heading: 'Wat ik maak en weggeef',
    lead: 'Extensies voor Joomla, modules voor Magento en gereedschap voor AI. Gemaakt voor eigen werk, daarna open source gezet. Gratis te gebruiken.',
    recent: 'Net uitgebracht',
    list: 'Alle projecten',
    filter: 'Toon',
    categories: { all: 'Alles', joomla: 'Joomla', magento: 'Magento', tools: 'AI en tools' },
    kind: { joomla: 'Joomla-extensie', magento: 'Magento-module', tools: 'open source' },
    becomes: 'wordt',
    noRelease: 'Nog geen release',
    breadcrumb: 'Kruimelpad',
    download: 'Download',
    toInstall: 'Installeren',
    code: 'Bekijk de code op GitHub',
    facts: {
        works: 'Werkt met',
        updated: 'Bijgewerkt',
        licence: 'Licentie',
        price: 'Prijs',
        free: 'Gratis'
    },
    orLater: 'of later',
    problem: 'Herkenbaar?',
    example: 'Voorbeeld',
    does: 'Wat het doet',
    contains: 'In één pakket',
    needs: 'Wat je nodig hebt',
    install: 'Installeren',
    news: 'Wat is er nieuw',
    added: 'Nieuw',
    fixed: 'Opgelost',
    maintenance: 'Alleen documentatie en onderhoud.',
    noNotes: 'Geen toelichting bij deze versie.',
    otherNotes: 'Lees de toelichting op GitHub',
    allVersions: 'Alle versies op GitHub',
    noVersions: 'Er is nog geen release. De code op GitHub is de laatste versie.',
    related: 'Past hierbij',
    support: {
        before: 'Heb je er iets aan? Je kunt mijn werk steunen',
        link: 'via GitHub Sponsors',
        after: 'Het hoeft niet: alles blijft gratis.'
    },
    help: 'Hulp nodig bij installeren of aanpassen?',
    helpText: 'De code is gratis. Wil je dat ik het inricht of iets bijbouw, mail dan even.'
};

const en: typeof nl = {
    title: 'Open source: Joomla, Magento and AI tools | HKweb',
    description:
        'Free extensions for Joomla, modules for Magento and tools for AI, made by Hans Kuijpers. With explanations, downloads and the latest versions.',
    heading: 'What I build and give away',
    lead: 'Extensions for Joomla, modules for Magento and tools for AI. Built for my own work, then released as open source. Free to use.',
    recent: 'Just released',
    list: 'All projects',
    filter: 'Show',
    categories: { all: 'All', joomla: 'Joomla', magento: 'Magento', tools: 'AI and tools' },
    kind: { joomla: 'Joomla extension', magento: 'Magento module', tools: 'open source' },
    becomes: 'becomes',
    noRelease: 'No release yet',
    breadcrumb: 'Breadcrumb',
    download: 'Download',
    toInstall: 'Install',
    code: 'View the code on GitHub',
    facts: {
        works: 'Works with',
        updated: 'Updated',
        licence: 'Licence',
        price: 'Price',
        free: 'Free'
    },
    orLater: 'or later',
    problem: 'Sound familiar?',
    example: 'Example',
    does: 'What it does',
    contains: 'In one package',
    needs: 'What you need',
    install: 'Install',
    news: 'What’s new',
    added: 'New',
    fixed: 'Fixed',
    maintenance: 'Documentation and maintenance only.',
    noNotes: 'No notes for this version.',
    otherNotes: 'Read the notes on GitHub',
    allVersions: 'All versions on GitHub',
    noVersions: 'There is no release yet. The code on GitHub is the latest version.',
    related: 'Goes well with',
    support: {
        before: 'Is this useful to you? You can support my work',
        link: 'through GitHub Sponsors',
        after: 'You don’t have to: everything stays free.'
    },
    help: 'Need help installing or changing it?',
    helpText:
        'The code is free. If you want me to set it up or build something extra, send me an email.'
};

export const OPEN_SOURCE = { nl, en };

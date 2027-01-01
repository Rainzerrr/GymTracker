const SHORT_ENDING = / (\S{1,2})$/

// « Full Body A » : la lettre finale ne se retrouve jamais seule sur sa ligne.
export const bindShortEnding = (text: string): string => text.replace(SHORT_ENDING, '\u00a0$1')

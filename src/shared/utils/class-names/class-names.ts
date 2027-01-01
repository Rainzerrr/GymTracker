// Assemble des classes BEM en ignorant les modificateurs conditionnels absents.
export const classNames = (...classes: (string | false | null | undefined)[]): string =>
  classes.filter(Boolean).join(' ')

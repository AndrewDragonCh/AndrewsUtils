export const randomNumber = (min: number, max: number): number => Math.floor(Math.random() * max) + min;

export const isEven = (num: number): boolean => num % 2 === 0;

export const isOdd = (num: number): boolean => num % 2 !== 0;
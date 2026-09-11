import type { ClassValue } from 'clsx';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...classValue: ClassValue[]) => twMerge(clsx(...classValue));

export default cn;

// Development builds label unknown content; production builds omit it.
export const isPreview = process.env.NODE_ENV !== 'production';

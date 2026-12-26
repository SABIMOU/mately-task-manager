import Constants from 'expo-constants';

/**
 * Adresse de l'API. Sur un téléphone, « localhost » désigne le téléphone lui-même :
 * en développement, on reprend donc l'adresse de l'ordinateur qui sert l'application.
 */
const hote = Constants.expoConfig?.hostUri?.split(':')[0] ?? 'localhost';

export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? `http://${hote}:3000/api`;

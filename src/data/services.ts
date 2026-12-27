import servicesJson from './services.json';
import { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = servicesJson as ServiceItem[];

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return SERVICES.find((service) => service.slug === slug);
}

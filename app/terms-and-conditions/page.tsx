import { getPolicyMetadata } from '@/lib/policyMetadata';
import PolicyContent from '@/components/PolicyContent';

export const generateMetadata = () =>
  getPolicyMetadata('terms-and-conditions', 'Terms & Conditions');

export default function TermsAndConditionsPage() {
  return <PolicyContent type="terms-and-conditions" fallbackTitle="Terms & Conditions" />;
}

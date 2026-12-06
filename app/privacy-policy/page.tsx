import { getPolicyMetadata } from '@/lib/policyMetadata';
import PolicyContent from '@/components/PolicyContent';

export const generateMetadata = () => getPolicyMetadata('privacy-policy', 'Privacy Policy');

export default function PrivacyPolicyPage() {
  return <PolicyContent type="privacy-policy" fallbackTitle="Privacy Policy" />;
}

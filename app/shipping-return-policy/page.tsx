import { getPolicyMetadata } from '@/lib/policyMetadata';
import PolicyContent from '@/components/PolicyContent';

export const generateMetadata = () => getPolicyMetadata('return-policy', 'Return Policy');

export default function ReturnPolicyPage() {
  return <PolicyContent type="return-policy" fallbackTitle="Return Policy" />;
}

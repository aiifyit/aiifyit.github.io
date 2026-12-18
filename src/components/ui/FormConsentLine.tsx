export default function FormConsentLine({ className = '' }: { className?: string }) {
  return (
    <p className={`text-sm leading-relaxed ${className}`.trim()}>
      By submitting this form, you agree to our{' '}
      <a href="/form-consent/" className="underline underline-offset-4">Form Consent</a>{' '}
      and acknowledge our{' '}
      <a href="/privacy/" className="underline underline-offset-4">Privacy Notice</a>.
      Calls with AIify may be recorded and transcribed.
    </p>
  );
}

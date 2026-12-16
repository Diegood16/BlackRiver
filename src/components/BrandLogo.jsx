export default function BrandLogo({ className = 'h-10 w-auto' }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/logo.svg`}
      alt="BlackRiver"
      className={className}
      width={128}
      height={64}
    />
  )
}

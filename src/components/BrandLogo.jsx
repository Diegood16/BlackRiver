export default function BrandLogo({ className = 'h-7 w-auto' }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/logo.svg`}
      alt="BlackRiver"
      className={className}
      width={212}
      height={36}
    />
  )
}

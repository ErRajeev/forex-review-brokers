export default function AuthCompanyCard() {
  return (
    <aside className="flex flex-col justify-center text-center md:text-left space-y-8 animate-slideInLeft">
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
        Start your Business Journey
      </h1>
      <p className="text-lg md:text-2xl text-gray-600">
        Sign up with your work email to unlock exclusive tools and insights
        tailored for businesses.
      </p>
      <ul className="list-disc pl-6 space-y-3 text-gray-700 text-base md:text-lg">
        <li>Boost your team&apos;s productivity</li>
        <li>Track your revenue and growth</li>
        <li>Get advanced analytics and insights</li>
      </ul>
    </aside>
  );
}

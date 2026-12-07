import { profile } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-mist">
      <p>&copy; {new Date().getFullYear()} {profile.name}</p>
      <a href="#top" className="mt-2 inline-block text-volt hover:underline">Back to top</a>
    </footer>
  );
}

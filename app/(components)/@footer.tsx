export default function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-white p-4 text-center mt-8 postion: fixed bottom-0">
      <p>&copy; {new Date().getFullYear()} MyApp. All rights reserved.</p>
    </footer>
  );
}

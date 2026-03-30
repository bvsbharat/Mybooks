export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Partner With Us</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Be an Affiliate</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Become a Contributor</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Company & Legal</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Our Team</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Newsletter</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Privacy Policy</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Support</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><a href="mailto:hi@bytebytego.com" className="text-sm hover:text-white no-underline text-brand">hi@bytebytego.com</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Report a Bug</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm">Resources</h3>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">YouTube</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Visual Dev Guides</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Find Jobs</a></li>
              <li><a href="#" className="text-sm hover:text-white no-underline text-gray-400">Prepare for Coding Interviews</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-gray-700 text-center text-sm">
          Copyright &copy;2022-2026 ByteByteGo Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

import React from "react";

const Footer = () => {
  return (
    <footer className="text-center py-8 mt-10 bg-gray-100">
      <div className="flex justify-center gap-6 mb-4">
        {["Twitter", "Facebook", "LinkedIn"].map((social) => (
          <a
            key={social}
            href="#"
            className="text-[#132322] no-underline hover:text-red-500 transition-colors font-medium"
          >
            {social}
          </a>
        ))}
      </div>
      <p className="text-gray-400 text-xs">
        © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy
        Policy
      </p>
    </footer>
  );
};

export default Footer;

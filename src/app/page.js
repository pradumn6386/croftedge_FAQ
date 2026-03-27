import Image from "next/image";

   export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#929198] py-20 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-blue-900">
            Frequently Asked Questions
          </h1>
          <div className="w-16 h-1 bg-gray-900 mx-auto mt-4 rounded"></div>
          <p className="mt-6 text-bold-600 text-lg">
            Everything you need to know about working with Croftedge Consulting.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What is CraftEdge Consulting?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
               CraftEdge Consulting is a B2B Talent Partnership firm that connects industry-ready talent with companies, focusing on eliminating hiring gaps and improving workforce efficiency.
            </p>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What is the main mission of CraftEdge?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
               The mission is to “bridge the gap between emerging talent and corporate excellence” by providing skilled, job-ready professionals.
            </p>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What makes CraftEdge different from traditional recruitment agencies?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
              CraftEdge eliminates the 3–6 month onboarding/training period by providing candidates who are:
            </p>
            <ol className="mt-4 text-gray-600 leading-relaxed">
              <li>Pre-trained</li>
              <li>Industry-ready</li>
              <li>Productive from Day 1</li>
            </ol>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What type of talent does CraftEdge provide?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
              CraftEdge offers talent that is:
            </p>
            <ol className="mt-4 text-gray-600 leading-relaxed">
              <li>Industry-ready</li>
              <li>Pre-screened and quality-checked</li>
              <li>Skilled with hands-on experience</li>
              <li>Strong in communication and workplace readiness</li>
            </ol>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What is Build-To-Hire?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
               It is a “try-before-you-hire” model, where companies evaluate candidates on real projects before making a full-time offer.
            </p>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
                Is there any cost involved in hiring talent?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
                Some models are free of cost (like direct hiring & build-to-hire)
                Customized solutions (EdgeForce) are based on quotation
            </p>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
                Does CraftEdge provide talent across India?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
                Yes, CraftEdge has a Pan-India reach with a large talent pool for deployment in cities like Bangalore, Delhi, etc.
            </p>
          </details>

          <details className="group border border-gray-200 rounded-lg bg-white p-6 transition hover:shadow-sm">
            <summary className="flex justify-between items-center cursor-pointer text-base font-semibold text-gray-900">
               What kind of companies can work with CraftEdge?
              <span className="ml-4 text-red-700 group-open:hidden">open</span>
              <span className="ml-4 text-gray-700 hidden group-open:inline">close</span>
            </summary>
            <p className="mt-4 text-gray-600 leading-relaxed">
               CraftEdge works with:
            </p>
            <ul className="mt-4 text-gray-600 leading-relaxed">
              <li>Corporates</li>
              <li>Startups</li>
              <li>MSMEs</li>
              <li>Enterprises across various industries</li>
            </ul>
          </details>

        </div>

        {/* CTA */}
         <div className="mt-24 text-center bg-gray-900 text-white rounded-2xl p-10 shadow-lg">
          <h2 className="text-2xl font-semibold">
            Still have questions?
          </h2>

          <p className="mt-3 text-gray-300">
            Our team is here to help you with anything you need.
          </p>

          <a
            href="/contact"
             className="inline-block mt-6 px-6 py-3 bg-white text-gray-900 font-medium rounded-lg transition duration-300 hover:bg-gray-100 hover:shadow-md hover:-translate-y-0.5 active:scale-95"
          >
            Contact Us
          </a>
        </div>

      </div>
    </main>
  );
}

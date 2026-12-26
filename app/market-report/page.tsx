import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { TrendingUp, TrendingDown, Home, Calendar, DollarSign, BarChart, Phone } from "lucide-react";
import type { Metadata } from "next";
import { withPageCanonical } from "@/lib/metadata";

export const metadata: Metadata = withPageCanonical("/market-report", {
  title: "Las Vegas Real Estate Market Report, November 2026",
  description:
    "Las Vegas housing numbers for November 2026: valley-wide figures from Las Vegas REALTORS® and local figures from Rechat market data, with expert analysis from Nevada Properties.",
  keywords: [
    "Las Vegas real estate market",
    "Las Vegas home prices 2026",
    "Henderson real estate market",
    "Nevada housing market",
    "Berkshire Hathaway market report",
  ],
});

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Las Vegas Valley Real Estate Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Nevada Properties",
  },
  datePublished: "2026-01-23",
  dateModified: "2026-12-26",
  about: {
    "@type": "Place",
    name: "Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Market Intelligence
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Las Vegas Real Estate Market Report
            </h1>
            <p className="text-xl text-slate-600">
              November 2026 numbers | Expert analysis from{" "}
              <strong>Nevada Properties</strong>
            </p>
          </div>

          {/* Key Stats Overview */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Las Vegas Valley Market Snapshot | November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">$476,000</div>
                <div className="text-slate-300 text-sm">Median Single-Family Price</div>
                <div className="flex items-center justify-center mt-1 text-green-400 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  Down 2.7% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">69.2%</div>
                <div className="text-slate-300 text-sm">Sold Within 60 Days</div>
                <div className="flex items-center justify-center mt-1 text-green-400 text-sm">
                  Single-family homes
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">7,753</div>
                <div className="text-slate-300 text-sm">Homes Listed Without Offers</div>
                <div className="flex items-center justify-center mt-1 text-yellow-400 text-sm">
                  Up 10.2% from a year ago
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">~7</div>
                <div className="text-slate-300 text-sm">Months of Supply</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  Five months a year ago
                </div>
              </div>
            </div>
          <p className="text-center text-slate-400 text-xs mt-8">Las Vegas valley, November 2026 · Source: Las Vegas REALTORS®. Existing homes sold through the MLS.</p>
            <p className="text-center text-slate-300 text-sm mt-3">Northwest Las Vegas (ZIP 89131), November 2026: median sale price $527,000 (down 18.1% from a year ago), 21 homes sold, 23 days on market. Source: Rechat market data, November 2026, all residential.</p>
          </section>

          {/* Area Breakdown */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Data by Area
            </h2>
            <p className="text-slate-500 text-sm text-center mb-6">November 2026, all residential · Source: Rechat market data. ZIP-code rows cover wider areas than the named neighborhood, and small areas swing month to month.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  area: "Henderson",
                  median: "$472,375",
                  change: "-6.5%",
                  dom: 37,
                  trend: "down",
                },
                {
                  area: "Summerlin (ZIP 89138)",
                  median: "$730,000",
                  change: "+11.5%",
                  dom: 42,
                  trend: "up",
                },
                {
                  area: "City of Las Vegas",
                  median: "$427,500",
                  change: "-1.7%",
                  dom: 35,
                  trend: "down",
                },
                {
                  area: "North Las Vegas",
                  median: "$408,000",
                  change: "-4.0%",
                  dom: 35,
                  trend: "down",
                },
                {
                  area: "Southern Highlands area (ZIP 89141)",
                  median: "$497,450",
                  change: "-3.8%",
                  dom: 46,
                  trend: "down",
                },
              ].map((item) => (
                <div
                  key={item.area}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-4">{item.area}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Median Price</span>
                      <span className="font-semibold text-slate-900">{item.median}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Change From a Year Ago</span>
                      <span
                        className={`font-semibold ${item.trend === "up" ? "text-green-600" : "text-red-600"}`}
                      >
                        {item.change}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Days on Market</span>
                      <span className="font-semibold text-slate-900">{item.dom} days</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Expert Market Analysis
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-6">
                "Buyers in Las Vegas have more homes to choose from than they've had in years, and more room to negotiate. We're still seeing demand from California relocators and remote workers, and well-priced homes still sell. Sellers who price right from day one and prepare their homes are the ones getting results."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Nevada Properties
              </cite>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• More inventory = more choices</li>
                  <li>• Negotiating power is returning</li>
                  <li>• Mortgage rates change weekly; ask a lender for a current quote</li>
                  <li>• New construction offering incentives</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Nearly a seven-month supply means more competition</li>
                  <li>• Proper pricing is crucial</li>
                  <li>• Valley median price down 2.7% from a year ago</li>
                  <li>• 69.2% of homes sold within 60 days</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market Trends */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Key Market Trends to Watch
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">California Migration</h3>
                <p className="text-slate-600 text-sm">
                  Continued influx of California buyers seeking affordability and no state income
                  tax. Summerlin and Henderson remain top destinations.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Home className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">New Construction</h3>
                <p className="text-slate-600 text-sm">
                  Builders offering significant incentives including rate buydowns, closing cost
                  credits, and upgrades. Great time for new home buyers.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <BarChart className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Luxury Homes</h3>
                <p className="text-slate-600 text-sm">
                  In November 2026, 5 homes sold in The Ridges and 50 were listed for sale (Source: Rechat market data). Ask Dr. Jan for current $1M+ figures.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Is now a good time to buy in Las Vegas?",
                  a: "Yes. With more inventory, and returning negotiating power, buyers have more options than they've had in years. Well-priced homes are still moving quickly, but you won't face the bidding wars of 2021-2022.",
                },
                {
                  q: "Should I wait for prices to drop?",
                  a: "Prices have eased slightly. In November 2026 the Las Vegas valley median single-family price was $476,000, down 2.7% from a year earlier and below the $490,000 record set in May and June 2026 (Las Vegas REALTORS®). With more homes for sale, buyers can negotiate now. Trying to time the bottom is hard; buying when the payment fits your budget usually matters more.",
                },
                {
                  q: "Is this a buyer's or seller's market?",
                  a: "At November 2026's sales pace, the Las Vegas valley had nearly a seven-month supply of homes, up from five months a year earlier (Las Vegas REALTORS®). About six months is usually called balanced, so buyers now have more homes to choose from and more room to negotiate. Well-priced homes still sell: 69.2% of homes sold within 60 days.",
                },
                {
                  q: "What's happening with interest rates?",
                  a: "Mortgage rates change weekly, so ask a lender for a current quote. Some buyers use builder incentives or rate buydowns to lower their payment. VA and FHA options remain available.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific neighborhood or situation? Dr.
              Jan Duffy provides free market consultations.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Nevada Properties
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}

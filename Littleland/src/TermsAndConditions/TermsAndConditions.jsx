import SubHeader from "@/components/Header/SubHeader";
import { Helmet, HelmetProvider } from "react-helmet-async";

const TermsAndConditions = () => {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions | Little Land Toys</title>
      </Helmet>
      <div className="flex flex-col">
        <SubHeader title={"Terms and Conditions"} />
        <div className="py-8 max-w-[73rem] mx-2 md:mx-4 lg:mx-auto text-start text-black px-4">
          <h1 className="baloo-2 text-xl md:text-4xl font-weight-600 py-8">
            Welcome to Little Land Toys and Books Library
          </h1>
          <p className="baloo-2 text-base md:text-xl font-weight-400 text-gray-600">
            By accessing this website, you agree to comply with and be bound by
            the following terms and conditions. Please read these terms
            carefully before using our website.
          </p>
          <h2 className="baloo-2 text-xl md:text-2xl font-weight-600 text-gray-900 py-6 ">
            General Information
          </h2>
          <div className="px-4">
            <h3 className=" baloo-2 text-xl font-weight-500 text-gray-900 underline">
              Subscription fees are non-refundable and must be paid in advance.
            </h3>
            <ul className="list-disc list-outside unicodeBidi:isolate m-[2rem] ml-[2rem] text-sm md:text-base leading-5 md:leading-9">
              <li className="max-md:mb-2">
                Subscibers can rent up to the allowed number of toys/books as
                per their selected plan.
              </li>
              <li className="max-md:mb-2">
                All items must be returned in good condition.
              </li>
              <li className="max-md:mb-2">
                Late returns will be charged ₹50 per day per item.
              </li>
              <li className="max-md:mb-2">
                Customers must ensure toys/books are kept clean and maintained
              </li>
              <li className="max-md:mb-2">
                Minor wear and tear is acceptable.
              </li>
              <li className="max-md:mb-2">
                If an item is damaged beyond use, the customer must pay a
                compensation fee equal to the market value of the item and has
                to keep the item with themselves.
              </li>
              <li className="max-md:mb-2">
                If an item is lost, the customer must pay the full replacement
                cost.
              </li>
              <li className="max-md:mb-2">
                <strong>In case of non-payment for damage/loss:</strong>
                <ul className="list-disc list-outside unicodeBidi:isolate mr-[2rem] ml-[2rem] text-sm md:text-base leading-5 md:leading-9">
                  <li className="max-md:mb-2">
                    The customer’s subscription will be suspended immediately.
                  </li>
                  <li className="max-md:mb-2">
                    The customer will not be allowed to rent further items until
                    payment is made.
                  </li>
                  <li className="max-md:mb-2">
                    Legal action may be taken if necessary.
                  </li>
                </ul>
              </li>
              <li className="max-md:mb-2">
                A refundable security deposit of ₹1500 may be required at the
                stat of the subscription.
              </li>
              <li className="max-md:mb-2">
                The deposit will be used to cover any unpaid dues related to
                lost or damaged items.
              </li>
              <li className="max-md:mb-2">
                Customers can cancel their subscription anytime, but no refunds
                will be issued for the current month.
              </li>
              <li className="max-md:mb-2">
                All rented items must be retuned within 48 hours of
                cancellation.
              </li>
              <li className="max-md:mb-2">
                Customers who repeatedly fail to return items or make payments
                for lost/damaged items may be permanently blacklisted from using
                the service.
              </li>
              <li className="max-md:mb-2">
                In cases of non-payment, the company reserves the right to take{" "}
                <span className="font-weight-600">legal action</span>
              </li>
              <li className="max-md:mb-2">
                By subscribing, the customer agrees to these Ter
              </li>
              <li className="max-md:mb-2">
                The company reserves the right to update these terms at any
                time.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsAndConditions;

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText } from 'lucide-react';
import { BUSINESS_NAME } from '../constants/data';

gsap.registerPlugin(ScrollTrigger);

const Terms = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (parallaxRef.current) {
      gsap.to(parallaxRef.current, {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: parallaxRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }, []);

  return (
    <div className="min-h-screen">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div
          ref={parallaxRef}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/6238297/pexels-photo-6238297.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <FileText className="w-16 h-16 text-amber-500 mx-auto" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold text-white mb-4"
          >
            Terms & Conditions
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-200"
          >
            Last updated: {new Date().toLocaleDateString()}
          </motion.p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">1. Introduction</h2>
                <p className="text-gray-600 leading-relaxed">
                  Welcome to {BUSINESS_NAME.main}. These Terms and Conditions govern your use of our
                  services and website. By engaging our services, you agree to comply with and be
                  bound by these terms.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">2. Services</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {BUSINESS_NAME.main} provides interior design services including, but not limited
                  to:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Residential and commercial interior design</li>
                  <li>Space planning and layout design</li>
                  <li>Color consultation and material selection</li>
                  <li>Furniture and accessory sourcing</li>
                  <li>Project management and implementation</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">3. Client Responsibilities</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>
                    Provide accurate information about project requirements and budget constraints
                  </li>
                  <li>
                    Obtain necessary permissions and approvals from property owners or authorities
                  </li>
                  <li>Ensure timely payment according to the agreed-upon schedule</li>
                  <li>
                    Provide access to the project site as needed during consultation and
                    implementation
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">4. Payment Terms</h2>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>An initial deposit is required to commence project work</li>
                  <li>Progress payments are due according to project milestones</li>
                  <li>Final payment is due upon project completion</li>
                  <li>Late payments may incur additional fees</li>
                  <li>All fees are non-refundable once work has commenced</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">5. Project Timeline</h2>
                <p className="text-gray-600 leading-relaxed">
                  Project timelines are estimates and may be subject to change due to unforeseen
                  circumstances, delays in material delivery, or changes in project scope. We will
                  make reasonable efforts to adhere to agreed timelines and communicate any
                  necessary adjustments.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">6. Intellectual Property</h2>
                <p className="text-gray-600 leading-relaxed">
                  All design concepts, drawings, and specifications remain the intellectual property
                  of {BUSINESS_NAME.main} until full payment is received. Upon full payment, the
                  client receives a license to use the designs for the specified project only.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">7. Changes and Revisions</h2>
                <p className="text-gray-600 leading-relaxed">
                  Minor revisions are included in the project scope. Major changes or additional
                  revisions may incur additional fees and extend the project timeline. All changes
                  must be approved in writing by both parties.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">8. Warranty and Liability</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {BUSINESS_NAME.main} warrants that services will be performed in a professional
                  manner consistent with industry standards. However, we are not liable for:
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                  <li>Defects in third-party products or materials</li>
                  <li>Improper installation by contractors</li>
                  <li>Normal wear and tear of furnished items</li>
                  <li>Damage caused by the client or third parties</li>
                </ul>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">9. Termination</h2>
                <p className="text-gray-600 leading-relaxed">
                  Either party may terminate the agreement with written notice. In the event of
                  termination, the client is responsible for payment for all work completed and
                  expenses incurred up to the termination date.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  10. Confidentiality
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  We respect your privacy and maintain confidentiality regarding all project details
                  and client information, except where disclosure is required by law or with your
                  express permission for portfolio or marketing purposes.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  11. Dispute Resolution
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  In the event of any dispute arising from these terms or our services, both parties
                  agree to first attempt resolution through good-faith negotiation. If negotiation
                  fails, disputes will be resolved through mediation or arbitration.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  12. Changes to Terms
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {BUSINESS_NAME.main} reserves the right to modify these terms at any time. Updated
                  terms will be posted on our website with the revision date. Continued use of our
                  services constitutes acceptance of the modified terms.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  If you have any questions about these Terms and Conditions, please contact us at:
                </p>
                <p className="text-gray-600 mt-4">
                  <strong>Email:</strong> {BUSINESS_NAME.email}
                  <br />
                  <strong>Phone:</strong> {BUSINESS_NAME.phone}
                  <br />
                  <strong>Address:</strong> {BUSINESS_NAME.address}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Terms;

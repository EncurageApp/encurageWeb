import React, { useEffect } from "react";
import ReactGA from "react-ga4";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

export const Privacy = () => {
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: window.location.pathname });
  }, []);

  const { pathname, search } = useLocation();
  const canonical = `https://www.encurage.app${pathname}${search}`;

  return (
    <>
      <Helmet>
        <title>Privacy policy | Encurage</title>
        <meta name="description" content="Privacy policy" />
        <meta property="og:title" content="Encurage – Child Health Tracker" />
        <meta property="og:description" content="Privacy policy" />
        <meta property="og:type" content="website" />
        <meta
          property="og:image"
          content="http://www.encurage.app/static/media/Layer_1.d871b316b4549478f451.png"
        />
        <meta
          property="og:url"
          content="https://encurage.app/helpcenter/Privacy"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Encurage – Child Health & Medication Tracker"
        />
        <meta name="twitter:description" content="Privacy policy" />
        <meta
          name="twitter:image"
          content="http://www.encurage.app/static/media/Layer_1.d871b316b4549478f451.png"
        />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <div className="privacy-policy">
        <h2>Privacy Policy</h2>

        <p>
          Myrtus Enterprises LLC (referenced below as "Encurage", "We", “Our” or
          “Us”) is committed to protecting the privacy of its users ("User/s",
          "You", or “Your”). We take your privacy very seriously, and recognize
          the importance of Your trust in Our handling of your personal
          information. This Privacy Policy describes Our information collecting
          and handling practices, and Our commitments, as well as Your rights in
          connection therewith, all with respect to the services provided by Our
          mobile application, Encurage ("Services'' and "App").
          <br />
          This Privacy Policy is part of our Terms and Conditions. Unless
          defined otherwise, all capitalized terms used in this Privacy Policy
          but not defined, shall have the meaning ascribed to them in Encurage’s
          Terms and Conditions.
          <br />
          By using the App and the Services, You acknowledge that You have
          reviewed both our Terms and Conditions and this Privacy Policy and
          agree to be bound by them.
          <br />
          IF YOU DO NOT AGREE TO ALL OF THE PROVISIONS OF THIS PRIVACY POLICY,
          IN THEIR ENTIRETY, DO NOT ACCESS OR USE ANY PART OF THE APP. IF YOU DO
          NOT WISH TO AGREE TO ANY CHANGE/S MADE TO THIS PRIVACY POLICY IN
          ACCORDANCE WITH ITS PROVISIONS, PLEASE CEASE ALL USAGE OF THE APP,
          DELETE YOUR ACCOUNT AND DELETE ALL COPIES OF THE APP FROM ALL YOUR
          DEVICES.
        </p>

        <h3>DATA AND PERSONAL INFORMATION WE COLLECT</h3>

        <p>
          We may collect information that is unique to You or to Your child, and
          can be used to contact or identify You or Your child and/or a child
          that is under Your legal custody. The personal information categories
          are collected in accordance with Your use of the App and the Services.
          Some information categories listed below, as well as specific types of
          information that fall under the categories listed below, may be
          collected as a result of Your voluntary choice to provide these while
          using the App and Our Services.
          <br />
          The personal information You provide to Us may include:
        </p>
        <ul>
            <li>
              <p>
                <span>Contact and account data information:</span> Your name;
                Your date of birth; Your email address; Facebook and/or Google
                and/or Apple login, if You choose to connect through one of
                those; Your profile picture.
              </p>
            </li>
            <li>
              <p>
                <span>Care Family Members information:</span> if You choose to
                invite any person to be added as a Care Family Member, as part
                of using the Caring Together feature of the App, or if You were
                invited to download and Use the App as a Care Family Member, We
                may collect: contact and account data information as specified
                above in connection with the Care Family Member’s account
                creation; contact details, such as email address, phone number,
                or any other contact details You choose to use when You invite
                someone to download and use the ServiceS; the name of anyone who
                sent You such an invitation.
              </p>
            </li>
            <li>
              <p>
                <span>Information about Your children: </span>name; date of
                birth; weight; profile picture; various data and information in
                connection with Your children’s daily life, which may include
                without limitation: feeding activity, sleep activity,
                introducing solids activity, diapers related information, potty
                training activity, growth including weight and height.
              </p>
            </li>
            <li>
              <p>
                <span>
                  Personal Health information connected to Your children:
                </span>{" "}
                medicines administered, including dosages, frequency, timing and
                duration; medicine’s schedules and history of administration;
                medical conditions and diagnoses; treatment plans; symptoms of
                any kind, whether related or unrelated to a certain medical
                condition or diagnosis; side effects of any kind, whether
                related or unrelated to any medication, treatment or medical
                condition or diagnosis; vitals’ measurements; therapies of any
                kind; Your children’s experience, reaction or progress in
                connection with taking medication and/or getting any type of
                therapy or treatment.
              </p>
            </li>
            <li>
              <p>
                <span>Communications:</span> if You choose to contact Us and
                provide additional information that may be required for Us to
                respond to Your inquiry, we may also collect Your name, email
                address and any additional contact information in connection
                therewith.
              </p>
            </li>
            <li>
              <p>
                <span>Other data:</span> that is not specifically listed here,
                which We will use as described in this Privacy Policy.
              </p>
            </li>
        </ul>
        <p>
          All of the above categories and types of personal information, or any
          part thereof, will be referred to in this Privacy Policy as “Personal
          Information”.
          <br />
          We collect Personal Information from You when You voluntarily provide
          such Personal Information to Us, and via the use of the App and
          Services by You. With respect to any Personal Information of Your
          child, or a child under Your custody or legal guardianship, You hereby
          represent and warrant that You have the legal authority to use the App
          and the Services in connection with Your child, as described in Our
          Terms and Conditions; and that You give Your verifiable parental
          consent to such collection and retention of Personal Information in
          compliance with applicable law. With respect to any person whom You
          chose to invite to be added as a Care Family Member: invited Care
          Family Members who accepted Your invitation and created an account may
          provide Us with more Personal Information related to Your child, and
          may edit any provided Personal Information related to Your child. By
          inviting a person to join as a Care Family Member, You represent and
          warrant that You have obtained such person’s consent to provide us
          with Personal Information related to such person, in order to
          facilitate their invitation to download the App and join as a Care
          Family Member; and that You allow them to provide Us and/or edit any
          Personal Information related to Your child.
          <br />
          It is Your voluntary decision whether to provide Us with any such
          Personal Information, but parts of Our Services may be dependent upon
          the provision of such information in order to function properly.
          Should You choose not to share such information with Us, such parts
          may not function or be available to You. Please do not use any
          Services requiring the provision of such information.
        </p>

        <h3>Automatically collected technical information</h3>
        <p>
          In addition to the above, We and our service providers may
          automatically collect and\or receive technical information in the
          regular course of Your use of the App or Service, some of which may be
          considered personal (and shall be included within the Personal
          Information), and some of which is non-personal. Such automatically
          collected information may include: information about Your tablet,
          mobile device or computer (desktop or laptop) types and versions,
          manufacturers and models; operating system type and version; screen
          resolution; unique device identifier; software; network (Wi-Fi, 5G,
          LTE etc.); mobile device carrier; Your usage of the Service; general
          location data such as city, state or geographic area; time zone;
          browser type; Internet Protocol (IP) address; network Media Access
          Control (MAC); information collected through Cookies (as defined
          below); language preference or settings; referring pages or screens,
          exit pages or screens, navigation paths between pages or screens, and
          URLs; number of clicks; domain names; landing pages, pages or screens
          viewed and the order of those viewed pages and screens; the amount of
          time spent on particular pages and screens; the date and time of
          accessing and viewing these pages and screens; the activity while on a
          page or screen; whether You open, forward or click-through emails and
          ads; log files, and other usage data including data and information
          received whenever You interact with Encurage, or use the Services or
          App.
          <br />
          <span>Non-personal information</span> - We collect certain
          non-personal and non-identifiable information, such as some of the
          categories and types of information included in the “Automatically
          collected technical information” as described in this Privacy Policy;
          as well as information in connection with the use of analytics and
          other tools We make available, (e.g., information about the device,
          browser type and other information automatically sent); and
          statistical and aggregated information about Your use of the App and
          Our Services.
        </p>

        <h3>HOW DO WE USE YOUR PERSONAL INFORMATION</h3>
        <p>
          We use Your Personal Information for the following purposes, or as
          otherwise described at the time of collection:
          <br />
          <span>Services Provision, Maintenance and Improvement</span> - We use
          the information You provide Us to provide, operate and improve the
          Services: maintain the functionality of the Services; maintain Your
          user account connected to the App; respond to Your feedback, support
          or information requests and questions, including providing technical
          assistance and support; personalize Your experience while using the
          App and customize the Services in accordance with Your needs and
          preferences; help diagnose and fix problems with the Services; make
          the Services more useful and helpful; develop new and additional
          capabilities, features and functionalities for the continuing
          improvement and enhancement of the App, the Services, and tools and
          technologies used in connection therewith, including through third
          parties such as contractors, sub-contractors and service providers.
          <br />
          <span>Research and Analytics</span> - By analyzing all information We
          receive, We may compile statistical information across a variety of
          users (“Statistical Information”). Statistical Information is
          aggregate information that is not personally identifiable, cannot be
          used to identify You or any other user, and helps Us analyze and
          understand trends, preferences and needs in connection with the usage
          of the App and the Services, so that Our Services and associated
          technology and services can be tailored to Users’ needs, or otherwise
          enhanced or improved, and so that new services can be considered.
          Statistical Information may also help Us to prevent fraud. We may
          share Statistical Information with Our partners, and with other third
          parties without restriction, for our lawful business purposes,
          pursuant to commercial terms that We determine in Our sole discretion,
          as long as We have removed any information that may be used to
          identify any specific individual or user.
          <br />
          <span>Communications</span> - We may use Your Personal Information to
          communicate with You about the Services, for example: respond to Your
          emails, questions, comments, or requests; provide You with customer
          service, technical assistance and support; send You confirmations,
          updates, security alerts, support and administrative messages, updates
          or announcements.
          <br />
          <span>Marketing</span> - We may use Your Personal Information to send
          You Services or App related direct marketing communications that We
          think may be of interest to You, subject to applicable laws. You may
          opt out of receiving direct marketing communications, as described in
          the Your Privacy Choices section of this Privacy Policy.
          <span>Compliance and Protection</span> - We may use Your Personal
          Information to: comply with applicable laws and regulations, as well
          as legal and regulatory requirements, including legal processes, such
          as respond to subpoenas, court orders, or requests from government or
          regulatory authorities; take precautions against liabilities,
          investigate and defend Encurage against any third party claims or
          allegations; assist government enforcement agencies, protect the
          security and integrity of the App and Services, and protect its rights
          and property; protect Your or third parties’ rights, safety or
          property; take preventive measures, investigate and defend Encurage
          from illegal, unauthorized, harmful or fraudulent activities.
          <span>Enforcement</span> - We may use Your Personal Information to
          enforce the Terms and Conditions governing the Services, as well as
          this Privacy Policy.
          <span>Retention</span> - We retain Your collected Personal Information
          for as long as it is necessary to provide the Services to You and to
          Care Family Members, if you chose to add them, and to achieve any
          other purposes for which the information was collected, including to
          continue to maintain Your account. We will also retain the collected
          Personal Information as necessary to comply with applicable legal or
          regulatory obligations and requirements; resolve disputes; establish
          or defend against legal claims; defend Encurage from fraud; and to
          enforce our agreements, including the Terms and Conditions governing
          the Services and this Privacy Policy. We determine the appropriate
          retention periods of Your Personal Information while taking into
          consideration the type of information, its amount, level of
          sensitivity, and the purposes for which it is collected and retained.
          If We determine that it is no longer necessary to retain Your Personal
          information, we may anonymize it into non-personally-identifiable
          information, and continue to process it in accordance with the
          provisions of this Privacy Policy; delete it; or separate it from the
          rest of the Personal Information, in which case it will no longer be
          processed or used, and may remain in backup copies or system logs for
          longer periods. You acknowledge and agree that We may continue to use
          any non-personally-identifying information in accordance with this
          Privacy Policy with no time limitation, including following the
          cancelation and/or deletion of Your App account and/or removal of the
          App or Services from any of Your devices, for any reason whatsoever.
        </p>

        <h3>HOW WE MAY SHARE YOUR PERSONAL INFORMATION</h3>
        <p>
          We are committed to protecting Your privacy, and will not share or
          disclose information about You or Your child, unless otherwise
          permitted in accordance with the following terms, or as required by
          any law, as described further under this section.
          <br />
          We may share Your Personal information with the following individuals
          and/or entities, and for the following purposes:
        </p>
        <ul>
          <li>
            <p>
              Subcontractors and third party service providers that provide
              Encurage with a variety of services necessary for developing,
              operating and maintaining the App, and for providing the Services.
              These may include, without limitation, cloud computing services,
              software development and QA services, payment processors, hosting,
              information technology, analysis regarding the use of the
              Services, customer support, email delivery, and marketing. Said
              subcontractors and third party service providers may have access
              to Your Personal Information for the purposes set forth in this
              Privacy Policy, to the extent it is reasonably necessary for them
              in order to perform their obligations towards Us, and will be
              subject to confidentiality obligations regarding Your Personal
              Information.
            </p>
          </li>
          <li>
            <p>
              Our subsidiaries, parents and/or affiliates, for purposes
              consistent with this Privacy Policy.
            </p>
          </li>
          <li>
            <p>
              Professional advisors, including attorneys, auditors, or insurers,
              to the extent it is reasonably necessary in order for them to
              provide us their services in connection with the App and the
              Services.
            </p>
          </li>
          <li>
            <p>
              Any third party to whom disclosure of data and information is
              necessary for Us in order to enforce Our agreements and policies,
              to investigate any claims against Encurage, and to protect the
              rights and property of Encurage or its agents, employees and
              customers. Without derogating from the generality of the
              foregoing, We may disclose data as We reasonably believe necessary
              to investigate and protect the security of Our software, servers
              and other equipment.
            </p>
          </li>
          <li>
            <p>
              Any third party to whom disclosure of data and information is
              necessary in order to facilitate the provision of updates, product
              and technical support, and other services to You (if any);
            </p>
          </li>
          <li>
            <p>
              For the purpose of analysis and statistics, provided that the data
              disclosed is de-identified or anonymized and is not personally
              identifiable;
            </p>
          </li>
          <li>
            <p>
              Personal Information and other information and data may be
              disclosed or transferred in connection with business transactions
              pertaining to all or part of Our business or assets, involving
              merger, consolidation, sale, acquisition, change of control of
              Encurage, or other corporate reorganization in which Encurage
              participates (or any negotiation process with respect to these
              events) or in the event of an insolvency, bankruptcy, or
              receivership, in which data and information are transferred to one
              or more third parties as one of Our business assets; and
            </p>
          </li>
          <li>
            <p>
              If required to do so by any law, regulation, subpoena or court
              order; or in the good-faith belief, that (i) disclosing such
              information is necessary to comply with any law or respond to any
              court order, search warrant or equivalent, or where in Encurage’s
              reasonable belief an action is needed in order to protect the
              personal safety of any individual; or (ii) such disclosure is
              appropriate or necessary in order to enforce Our Terms and
              Conditions or this Privacy Policy, take precautions against
              liabilities, investigate and defend ourselves against any third
              party claims or allegations, assist government enforcement
              authorities and agencies, regulatory authorities and courts,
              protect the security or integrity of Our App and servers and
              protect Our rights and property, or the rights and property of the
              Services' users. We will comply with any and all applicable law
              that requires the collection and provision of Your data, including
              Personal Information, to the applicable authorities.
            </p>
          </li>
        </ul>
        <p>
          Subject to the provisions of this How We May Share Your Personal
          Information section, this Privacy Policy does not apply to the
          practices of entities Encurage does not own or control, or to
          individuals who Encurage does not employ or manage, including any
          third parties to whom Encurage may disclose Personal Information.
        </p>
        <h3>COOKIES</h3>
        <p>
          Cookies are small text files containing strings of information that
          are locally stored on Your device, if Your device is set to permit
          storage of cookies.
          <br />
          We may use cookies, or other industry-standard technologies, including
          but not limited to web beacons, gifs, pixel tags, or log files to
          automatically collect certain information when You use our App and/or
          Services (collectively, “Cookies”) in order to help Us learn about how
          You use the App and Services, letting you navigate the App and
          Services more efficiently, remembering your preferences, and to
          generally enhance your online experience.
          <br />
          You may adjust Your device, operating system tracking settings, or
          cookie preferences to limit certain tracking components, or to delete
          certain types of Cookies, however by doing so, You may not be able to
          use certain features or capabilities of the App or Services, or take
          full advantage of all of Our offerings. You can prohibit and/or delete
          Cookies, for example, through the settings option of your device or
          via uninstalling the App from Your device.
        </p>
        <h3>CHILDREN</h3>
        <p>
          People under the age of eighteen (18) MAY NOT access and/or use the
          App and Services and/or provide Us with any Personal Information, with
          the sole exception of a person who is at least sixteen (16) years old,
          and that has obtained the permission of their parent or legal guardian
          to download and use the App and/or Services. Except as expressly
          permitted by law, We do not knowingly collect or maintain Personal
          Information from anyone under the age of 18, or between the ages of 16
          and 18 that has not obtained the permission of their parent or legal
          guardian to do so. If a parent or a legal guardian believes that their
          child, or a child under their custody or legal guardianship has
          provided Personal Information to Us, or that Personal Information of
          their child, or a child under their custody or legal guardianship has
          been provided to Us by a third party without their consent, they can
          contact Us as specified in the How to Contact Us section of this
          Privacy Policy, and upon verifying that Personal Information has thus
          been provided, We will take steps to delete it within a reasonable
          period of time.
        </p>
        <h3>OTHER WEBSITES AND SERVICES</h3>
        <p>
          We may include in the App or Services links to websites, mobile
          applications or other online services that are operated by third
          parties. We are not responsible for the practices employed by such
          websites, mobile applications and other online services, including any
          information or content contained within them; and including such links
          on Our App or Services does not create or imply any endorsement on Our
          part of these third parties. Please be aware that if You choose to
          follow a link to go from the App to any third party's website, mobile
          application or service, such third party's own rules and privacy
          policy will apply and govern Your activities and any information You
          disclose while interacting with such third parties. We encourage You
          to read such privacy policies of any third-party websites or mobile
          applications that You visit in order to understand how they use,
          collect and store your information. It is the sole responsibility of
          such third parties to adhere to any applicable restrictions on the
          disclosure of Your Personal Information, and You acknowledge and agree
          that We are not responsible for any wrongful use or disclosure made by
          such third parties, and that We do not have any control over such
          third-parties. If You are using a third-party's website, mobile
          application or service and You allow them to access Your Personal
          Information and user content You do so at Your own risk.
          <br />
          Please be aware that this Privacy Policy does not cover or apply to
          any Personal Information that You may choose to share with or provide
          to third parties, such as social media platforms and online forums;
          Sharing Personal Information in this manner is Your sole
          responsibility, and You do so at Your own risk.
        </p>

        <h3>YOUR PRIVACY CHOICES</h3>
        <p>
          You have certain choices and rights in connection with Your Personal
          Information, as described in this Your Privacy Choices section. We
          comply with all applicable laws, and conduct continuous reviews of
          this Privacy Policy to ensure such compliance, including with respect
          to Your rights and choices. Without derogating from the general
          provisions of the Privacy Policy Updates section of this Privacy
          Policy, We may modify this Privacy Policy with respect to the scope or
          nature of Your rights and choices, including without limitation the
          rights and choices of Users residing in certain jurisdictions, in
          order to adhere to any applicable law. We encourage You to review the
          Privacy Policy posted on the App and on Our website: www.encurage.app
          (“Website”) regularly to learn of any modifications or updates in
          connection with Your rights and choices.
          <br />
          <span>Accessing and updating Your information</span> - If You use the
          App, You will be able to access, change, or delete Your Personal
          Information on the App. We encourage You to keep Your Personal
          Information current and accurate by updating it promptly on the App.
          <br />
          <span>Account deletion</span> - You may delete Your account by
          following the deletion process available on the App’s setting menu.
          You can also send Us a request to delete Your account by emailing Us
          at support@encurage.app.
          <br />
          <span>Personal Information deletion</span> - You may request that We
          delete the Personal Information You have provided Us through the App
          or Services, by emailing Us at support@encurage.app, and we will
          complete the deletion within a reasonable period of time.
          <br />
          <span>Opting-out of marketing communications</span> - You may choose
          to withdraw Your consent and opt-out of receiving marketing related
          emails from Us, by following the unsubscribe instructions included in
          these emails. You may also request that we unsubscribe You from
          receiving marketing related emails by emailing Us at
          support@encurage.app. We may continue to send You non-marketing
          related emails, such as service, technical, support or general updates
          emails.
          <br />
          <span>Setting Your mobile device permissions</span> - You may use Your
          mobile device’s privacy settings to disable Our access to certain
          types of data collected through it, such as your device’s precise
          geolocation.
          <br />
          <span>For California residents</span> - in accordance with the
          California Civil Code Section § 1798.83, if You are a California
          resident, You may request from Us, once a year and without charge, the
          names and addresses of those third parties to whom We have disclosed
          Your Personal Information for the third parties’ direct marketing
          purposes; as well as information regarding the categories of Personal
          Information that were disclosed to such third parties. To make such a
          request, please send an email to support@encurage.app.
          <br />
          If You have any questions or requests regarding Your privacy choices,
          please contact Us at support@encurage.app.
        </p>
        <h3>SECURITY</h3>
        <p>
          All information described in this Privacy Policy may be stored on
          database servers, including without limitation, using
          industry-accepted third party cloud computing services. We have
          implemented several technical, organizational and physical safeguards
          to secure and protect the transmission of Your Personal Information
          before it is transferred across the internet from Your system to Our
          servers, and to secure and protect Your Personal Information while it
          is stored on Our systems and/or on the applicable cloud service, inc.
          However, You should be aware that there is always some risk involved
          in transmitting information over the internet or information
          technology systems, and that there is also some risk that others could
          find a way to thwart Our, or the applicable cloud service provider’s,
          security systems. As a result, while We strive to protect Your
          Personal Information, We cannot ensure, warrant or guarantee the
          security and privacy of Your Personal Information or other content You
          transmit using the App or the Services, and You do so at Your own
          risk. Thus, We encourage You to exercise discretion regarding the
          Personal Information You choose to disclose; and take steps to help
          maintain the security and privacy of Your Personal Information, such
          as properly safeguarding Your account’s password, and limiting access
          to Your account.
        </p>
        <h3>INTERNATIONAL DATA TRANSFERS</h3>
        <p>
          Encurage is headquartered in the United States. We may transfer to and
          maintain Your Personal Information,including through Our service
          providers, on computers and/or servers located in other countries,
          where privacy laws may not be as protective as those in your state,
          province, country or area of jurisdiction.
        </p>
        <h3>PRIVACY POLICY UPDATES</h3>
        <p>
          We reserve the right to modify this Privacy Policy at any time. If so,
          We will update the date of this Privacy Policy, and post the modified
          Privacy Policy on the App and on the Website. Please note that any
          such modifications shall become effective immediately upon posting. If
          required by law, We will also notify You in an additional way, or ask
          for Your consent. We encourage You to review this Privacy Policy
          regularly for any changes or updates. Your continued use of our App
          and Services will be subject to the then-current Privacy Policy, and
          such continued use following the effective date of any modified
          Privacy Policy will be deemed as acceptance of the modified Privacy
          Policy. If any modification is unacceptable to You, You may cease
          using the App and Services. If You do not cease using the App or
          Services, You will be deemed to have accepted those modifications.
        </p>
        <h3>HOW TO CONTACT US</h3>
        <p>
          If You have any questions, comments or requests in connection with
          this Privacy Policy or our App or Services in general, please do not
          hesitate to contact us via email at:{" "}
          <span>support@encurage.app.</span>
        </p>
      </div>
    </>
  );
};

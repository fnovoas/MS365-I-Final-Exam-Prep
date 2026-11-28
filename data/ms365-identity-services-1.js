/*
 * Question bank: Microsoft 365 Identity and Services I.
 *
 * To use the quiz for another subject, copy this file, replace `meta` and
 * `questions`, and point the <script> tag in index.html at the new file.
 *
 * Question schema:
 *   id          number, unique
 *   topic       string, shown as a tag; used for "Topics to review"
 *   session     string, shown as a tag; one filter button per distinct value
 *   origin      string, the filter also matches this value
 *   question    string
 *   options     string[] (up to 6, lettered A-F)
 *   correct     index of the right option, or an array of indexes for
 *               multi-select questions
 *   explanation string
 *   source      string
 */
window.QUIZ_DATA = {
  meta: {
    "pageTitle": "Microsoft 365 Enterprise Administration — Practice Exam",
    "heading": "Microsoft 365 Identity and Services I — Practice Exam",
    "description": "60 practice questions covering Microsoft 365 identity and services, with 30 medium and 30 hard questions. Choose an answer to lock it in, then review the explanation and source.",
    "chips": [
      "Microsoft 365 Identity and Services I",
      "30 medium · 30 hard"
    ],
    "footer": "Practice set for Microsoft 365 Identity and Services I enterprise administration. Includes 30 medium and 30 hard questions with answers and explanations."
  },
  questions: [
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Fourth Coffee is decommissioning its on-premises Exchange servers and moving every mailbox to Exchange Online. In a project meeting, the CFO says that after the migration, \"Microsoft will be responsible for everything related to our email.\" According to the shared responsibility model, which responsibility stays with Fourth Coffee after the move?",
      "options": [
        "Installing operating system and security updates on the Exchange Online servers that host the mailbox databases",
        "Protecting the physical datacenters where the mailbox databases are stored",
        "Managing user accounts and their access, and protecting the information stored in the mailboxes",
        "Maintaining the network infrastructure that connects Microsoft's datacenters"
      ],
      "correct": 2,
      "explanation": "*(Cloud concepts: shared responsibility)* — In SaaS, Microsoft runs the datacenter, network, hosts, and application. The customer always keeps responsibility for its information and data, accounts and identities, and devices.",
      "source": "MS365 · Question 1 — Answer key",
      "id": 1
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Tailspin Toys' developers are building a customer-facing web application. They want to deploy their code to the cloud and scale out during holiday sales, but they don't want to install, patch, or manage operating systems, web servers, or runtimes. They still need full control of the application code and its data. Which cloud service type best meets these requirements?",
      "options": [
        "Infrastructure as a Service (IaaS)",
        "Platform as a Service (PaaS)",
        "Software as a Service (SaaS)",
        "A private cloud hosted in Tailspin Toys' own datacenter"
      ],
      "correct": 1,
      "explanation": "*(Cloud service types)* — In PaaS, the provider manages the OS, middleware, and runtime, and the customer manages the application and its data. IaaS would leave OS patching to the team. SaaS gives no control over code.",
      "source": "MS365 · Question 2 — Answer key",
      "id": 2
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Northwind Traders licenses Office 365 E3 for 1,500 users. It wants to move to a single subscription that, in addition to the Office apps and cloud services it already uses, includes Windows Enterprise licensing, Microsoft Intune for device management, and Microsoft Entra ID P1 for Conditional Access. Which subscription should Northwind Traders choose?",
      "options": [
        "Office 365 E1",
        "Office 365 E5",
        "Microsoft 365 Business Premium",
        "Microsoft 365 E3"
      ],
      "correct": 3,
      "explanation": "*(Office 365 vs. Microsoft 365)* — Microsoft 365 E3 adds Windows Enterprise, Intune, and Entra ID P1 to the Office 365 E3 workloads. Office 365 plans don't include these. Business Premium is capped at 300 users.",
      "source": "MS365 · Question 3 — Answer key",
      "id": 3
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "A project team at Contoso uses a standard channel named **Design** in Microsoft Teams to share files. The compliance officer needs to know where the channel's files are actually stored so that she can scope a retention policy correctly. Where are files that are shared in a standard Teams channel stored?",
      "options": [
        "In the OneDrive for Business account of the user who uploaded each file",
        "In the SharePoint site that belongs to the team, in a folder for the channel",
        "In the Exchange Online mailbox of the Microsoft 365 group behind the team",
        "In separate Teams storage that isn't connected to SharePoint or OneDrive"
      ],
      "correct": 1,
      "explanation": "*(Teams and SharePoint)* — Standard channel files are stored in the team's SharePoint site, in a folder for the channel. Files shared in 1:1 or group chats are stored in the sender's OneDrive.",
      "source": "MS365 · Question 4 — Answer key",
      "id": 4
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Fabrikam's HR director wants to: 1. Give every employee private, personal recommendations that help them protect focus time and cut down on after-hours work. 2. Create company-wide communities where employees from different departments share ideas and join leadership \"ask me anything\" (AMA) events. Which two Microsoft Viva apps should Fabrikam deploy? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "Viva Learning",
        "Viva Insights",
        "Viva Connections",
        "Viva Engage",
        "Viva Amplify"
      ],
      "correct": [
        1,
        3
      ],
      "explanation": "*(Microsoft Viva)* — Viva Insights gives personal, private wellbeing and productivity insights, such as protecting focus time. Viva Engage (formerly Yammer) hosts communities and AMA events.",
      "source": "MS365 · Question 5 — Answer key",
      "id": 5
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Lamna Healthcare runs several physiotherapy clinics. The clinic manager wants patients to book, reschedule, and cancel appointments on a web page. Appointments must appear automatically on each therapist's Outlook calendar, and patients must receive confirmation emails. Which Microsoft 365 app should the manager use?",
      "options": [
        "Microsoft Bookings",
        "Microsoft Planner",
        "Microsoft Lists",
        "Microsoft To Do"
      ],
      "correct": 0,
      "explanation": "*(Productivity apps)* — Bookings provides an online booking page connected to staff Outlook calendars, and it sends confirmation emails automatically.",
      "source": "MS365 · Question 6 — Answer key",
      "id": 6
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Woodgrove Bank lets employees read corporate email in Outlook on their personal iOS and Android phones. Employees refuse to enroll their personal devices in device management. The security team must still prevent users from copying corporate data from Outlook into personal apps, and must be able to remove only corporate data from a phone when an employee leaves. What should the administrator configure in Microsoft Intune?",
      "options": [
        "A device compliance policy that requires a device PIN and is assigned to all users",
        "Windows Autopilot deployment profiles assigned to the employees' phones",
        "App protection policies (mobile application management) for Outlook, without device enrollment",
        "A device configuration profile that restricts copy and paste, deployed to the phones after they're enrolled in Intune"
      ],
      "correct": 2,
      "explanation": "*(Intune: MAM)* — App protection policies protect corporate data inside apps without enrolling the device, and they support selective wipe of corporate data only.",
      "source": "MS365 · Question 7 — Answer key",
      "id": 7
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Proseware must deploy Microsoft 365 Apps for enterprise to 2,000 Windows PCs. The installation must come from a file share on the local network to save internet bandwidth and must not include Microsoft Access. The apps must receive feature updates only twice a year so that IT has time to test them. What should the administrator use?",
      "options": [
        "The Office Deployment Tool with a configuration file that excludes Access and specifies the Semi-Annual Enterprise Channel",
        "Self-service installation from the Microsoft 365 portal, with each user choosing which apps to install and Current Channel updates",
        "The Office Deployment Tool with a configuration file that excludes Access and specifies Current Channel",
        "Windows Autopilot, with Microsoft 365 Apps downloaded from the Office CDN on Monthly Enterprise Channel"
      ],
      "correct": 0,
      "explanation": "*(Microsoft 365 Apps deployment)* — The Office Deployment Tool's configuration file sets the source path, excluded apps, and update channel. Semi-Annual Enterprise Channel delivers feature updates twice a year. Current Channel (option C) updates much more often.",
      "source": "MS365 · Question 8 — Answer key",
      "id": 8
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False A Contoso employee signs in to Microsoft 365 with her password and approves an MFA prompt. When she opens the Finance SharePoint site, she gets an \"Access denied\" message because she isn't a member of the site. **Statement:** In this scenario, authentication succeeded but authorization failed.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(Identity concepts)* — Authentication proves who the user is (password plus MFA succeeded). Authorization decides what she can access, and access was denied.",
      "source": "MS365 · Question 9 — Answer key",
      "id": 9
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Fabrikam's company-owned Windows 11 laptops are joined to the on-premises Active Directory domain and managed with Group Policy. The security team wants these laptops to also be known to Microsoft Entra ID, so that Conditional Access can require a corporate device, without removing them from the on-premises domain. Which device identity should Fabrikam configure?",
      "options": [
        "Microsoft Entra registered",
        "Microsoft Entra joined",
        "Workgroup devices enrolled through Windows Autopilot",
        "Microsoft Entra hybrid joined"
      ],
      "correct": 3,
      "explanation": "*(Device identities)* — Hybrid joined devices are joined to on-premises AD and registered in Entra ID. Entra registered is for personal (BYOD) devices. Entra joined is a cloud-only join that would remove the on-premises domain membership.",
      "source": "MS365 · Question 10 — Answer key",
      "id": 10
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Developers at Tailspin Toys are building an application that runs on Azure virtual machines and must read secrets from Azure Key Vault. Security forbids storing passwords, client secrets, or certificates in code or configuration files, and wants the application's credentials to be managed and rotated automatically. Which identity should the application use?",
      "options": [
        "A user account whose password is stored in an environment variable",
        "A managed identity",
        "A B2B guest account",
        "A service principal that authenticates with a client secret stored in the app's configuration file"
      ],
      "correct": 1,
      "explanation": "*(Workload identities)* — Azure manages and rotates the credentials for a managed identity, so no secret is stored in code or configuration files.",
      "source": "MS365 · Question 11 — Answer key",
      "id": 11
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Adatum Corporation has signed up for Microsoft 365, and every user currently has an @adatum.onmicrosoft.com user name. The administrator adds the custom domain adatum.com in the Microsoft 365 admin center. Before users can get @adatum.com user names, Microsoft 365 must confirm that Adatum owns the domain. What should the administrator do at the domain's DNS hosting provider?",
      "options": [
        "Create a TXT record with the value that Microsoft 365 provides",
        "Create a CNAME record named autodiscover that points to autodiscover.outlook.com",
        "Change the MX record so that all of the domain's mail is delivered to Exchange Online",
        "Create an SRV record for Microsoft Teams"
      ],
      "correct": 0,
      "explanation": "*(Custom domains)* — You verify domain ownership with a TXT record (MS=ms########). MX, CNAME, and SRV records are service records that you add after verification.",
      "source": "MS365 · Question 12 — Answer key",
      "id": 12
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "A Litware administrator creates an account for a new remote employee in the Microsoft Entra admin center and then tries to assign a Microsoft 365 E3 license. The assignment fails, even though the subscription has unassigned licenses. Which user property must be set before the license can be assigned?",
      "options": [
        "Job title",
        "Manager",
        "Usage location",
        "Alternate email address"
      ],
      "correct": 2,
      "explanation": "*(Licensing)* — A usage location must be set before a license can be assigned, because service availability varies by country or region.",
      "source": "MS365 · Question 13 — Answer key",
      "id": 13
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Proseware's administrator deleted a sales manager's account in the Microsoft 365 admin center 45 days ago. The manager has returned from leave, and the company wants the original account back, with the same object ID and group memberships. **Statement:** The administrator can restore the original account from **Deleted users** in the Microsoft 365 admin center.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(User lifecycle)* — Deleted users stay soft-deleted for 30 days. After that, the account is permanently deleted and can't be restored.",
      "source": "MS365 · Question 14 — Answer key",
      "id": 14
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Relecloud's marketing team needs one collaboration object that automatically provides a shared mailbox and calendar, a SharePoint team site for documents, and a Planner plan, and that can be connected to a Microsoft Teams team later. Which type of group should the administrator create?",
      "options": [
        "Security group",
        "Distribution list",
        "Mail-enabled security group",
        "Microsoft 365 group"
      ],
      "correct": 3,
      "explanation": "*(Groups)* — A Microsoft 365 group provides a shared mailbox and calendar, a SharePoint site, and a Planner plan, and it can be Teams-enabled.",
      "source": "MS365 · Question 15 — Answer key",
      "id": 15
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Coho Winery licenses Microsoft 365 Business Standard, which includes only Microsoft Entra ID Free. The company wants every user whose **Department** attribute is \"Sales\" to be added automatically to a Sales group, and removed automatically when the attribute changes. Which solution meets the requirement, and what does it require?",
      "options": [
        "A security group with dynamic user membership; this works with Microsoft Entra ID Free",
        "A security group with dynamic user membership; this requires Microsoft Entra ID P1 (or higher) licenses",
        "A Microsoft 365 group with assigned membership that a group owner updates manually; this requires Microsoft Entra ID P2 licenses",
        "A distribution list with assigned membership; this works with Microsoft Entra ID Free"
      ],
      "correct": 1,
      "explanation": "*(Dynamic groups)* — Dynamic membership rules require Microsoft Entra ID P1 or higher for the users who are members of dynamic groups.",
      "source": "MS365 · Question 16 — Answer key",
      "id": 16
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Fabrikam's service desk staff must be able to reset passwords for standard (non-administrator) users. They must not be able to create users or manage groups, and company policy requires the least privileged built-in role that allows the task. Which role should you assign?",
      "options": [
        "Global Administrator",
        "User Administrator",
        "Password Administrator",
        "Privileged Authentication Administrator"
      ],
      "correct": 2,
      "explanation": "*(RBAC: least privilege)* — Password Administrator can only reset passwords for non-administrators and other Password Administrators. User Administrator can also create users and manage groups. Privileged Authentication Administrator can reset credentials for any user, including Global Administrators.",
      "source": "MS365 · Question 17 — Answer key",
      "id": 17
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Before deploying Microsoft Entra Connect Sync, Contoso's identity team finds that many on-premises user objects have duplicate proxyAddresses values, invalid characters in userPrincipalName, and empty mail attributes. The team wants to find and fix these problems before the first synchronization. Which tool should the team run?",
      "options": [
        "IdFix",
        "Microsoft Entra Connect Health",
        "Microsoft Secure Score",
        "The Microsoft 365 Apps admin center"
      ],
      "correct": 0,
      "explanation": "*(Sync planning)* — IdFix finds and helps fix duplicate and badly formatted attributes in AD before synchronization. Entra Connect Health monitors a sync deployment after it's running.",
      "source": "MS365 · Question 18 — Answer key",
      "id": 18
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Trey Research's on-premises Active Directory domain is named treyresearch.local. The company has verified treyresearch.com in Microsoft 365 and is about to synchronize users with Microsoft Entra Connect. Users must sign in to Microsoft 365 with user names such as anna@treyresearch.com. What should the administrator do before synchronizing?",
      "options": [
        "Rename the Active Directory forest to treyresearch.com",
        "Verify treyresearch.local as a custom domain in Microsoft 365",
        "Do nothing, because Microsoft Entra Connect automatically replaces .local suffixes with the tenant's default domain",
        "Add treyresearch.com as an alternative UPN suffix in Active Directory and update users' UPNs to use it"
      ],
      "correct": 3,
      "explanation": "*(Hybrid identity: UPN)* — A non-routable .local suffix can't be verified, so you add a routable UPN suffix that matches a verified domain and update users' UPNs. Otherwise, users sync with @tenant.onmicrosoft.com user names.",
      "source": "MS365 · Question 19 — Answer key",
      "id": 19
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Wingtip Toys has 40 employees and Microsoft 365 Business Standard licenses, which include only Microsoft Entra ID Free. The owner wants all users to register for MFA, administrators to always use MFA, and legacy authentication to be blocked, with minimal setup and no added cost. What should the administrator do?",
      "options": [
        "Create Conditional Access policies that require MFA for all users",
        "Turn on security defaults in Microsoft Entra ID",
        "Buy Microsoft Entra ID P2 and configure risk-based policies",
        "Configure a Microsoft Purview DLP policy"
      ],
      "correct": 1,
      "explanation": "*(Security defaults)* — Security defaults are free. They require MFA registration, enforce MFA for administrators, and block legacy authentication. Conditional Access requires P1.",
      "source": "MS365 · Question 20 — Answer key",
      "id": 20
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Margie's Travel synchronizes its on-premises Active Directory users to Microsoft Entra ID by using Microsoft Entra Connect Sync with password hash synchronization. Users want to reset forgotten passwords on the web without calling the help desk, and the new password must work right away when they sign in to their domain-joined office PCs. Which configuration meets this requirement?",
      "options": [
        "Enable self-service password reset only; with password hash synchronization, passwords reset in the cloud are synchronized back to Active Directory automatically",
        "Enable security defaults so that users can register authentication methods and reset their own passwords",
        "Enable self-service password reset and password writeback, and make sure users have Microsoft Entra ID P1 (or higher) licenses",
        "Switch from password hash synchronization to pass-through authentication, because pass-through authentication validates passwords on-premises and makes writeback unnecessary"
      ],
      "correct": 2,
      "explanation": "*(SSPR and writeback)* — Password writeback writes cloud password resets back to AD DS, and it requires Entra ID P1. Password hash sync only flows from on-premises to the cloud. Pass-through authentication still needs writeback for cloud resets.",
      "source": "MS365 · Question 21 — Answer key",
      "id": 21
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Alpine Ski House has Microsoft Entra ID P1. Security wants users to be prompted for MFA when they use Microsoft 365 from outside the company's two office networks, but not when they sign in from the offices' public IP ranges. What should the administrator configure?",
      "options": [
        "Security defaults, with the two office public IP ranges added as trusted IP addresses so that MFA is skipped in the office",
        "A Microsoft Intune device compliance policy that requires MFA outside the office",
        "Per-user MFA for each user, with the office IP ranges added to a Purview DLP policy",
        "A Conditional Access policy that requires MFA and excludes a trusted named location for the office IP ranges"
      ],
      "correct": 3,
      "explanation": "*(Conditional Access)* — With P1, you can use a Conditional Access policy that requires MFA and excludes a trusted named location. Security defaults can't exclude locations.",
      "source": "MS365 · Question 22 — Answer key",
      "id": 22
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False A developer at Contoso registers a new multitenant application in Contoso's Microsoft Entra tenant. Later, an administrator at Fabrikam grants consent so that Fabrikam users can sign in to the app. **Statement:** The application object exists only in Contoso's tenant, and a service principal (an enterprise application) that represents the app is created in Fabrikam's tenant when consent is granted.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(App registrations vs. enterprise apps)* — The application object lives only in the home tenant. A service principal is created in every tenant where the app is used or consented to, including the home tenant.",
      "source": "MS365 · Question 23 — Answer key",
      "id": 23
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Contoso's engineers often need to chat with and call engineers at Fabrikam, which also uses Microsoft Teams. They don't need to share files in Contoso's teams or channels, and the administrator doesn't want Fabrikam users to appear as guest accounts in Contoso's directory. What should the administrator configure?",
      "options": [
        "External access in the Teams admin center, allowing the fabrikam.com domain",
        "Guest access in Teams, inviting each Fabrikam engineer as a B2B guest",
        "A Microsoft 365 group with the Fabrikam engineers added as members",
        "Anonymous (\"Anyone\") sharing links in SharePoint"
      ],
      "correct": 0,
      "explanation": "*(Teams external collaboration)* — External access (federation) allows chats, calls, and meetings with other Teams organizations without creating guest accounts. Guest access adds people to teams as guests.",
      "source": "MS365 · Question 24 — Answer key",
      "id": 24
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Relecloud has been hit by phishing campaigns in which users clicked malicious URLs and opened weaponized Office attachments. The security team wants to: 1. Check URLs at the moment a user clicks them, in email and in Teams. 2. Open email attachments in a virtual environment (detonation) before they're delivered. Which two Microsoft Defender for Office 365 features should be configured? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "Safe Links",
        "Attack surface reduction rules",
        "Safe Attachments",
        "Cloud Discovery",
        "Sensitivity labels"
      ],
      "correct": [
        0,
        2
      ],
      "explanation": "*(Defender for Office 365)* — Safe Links scans URLs at the moment of the click. Safe Attachments detonates attachments in a sandbox. Attack surface reduction rules belong to Defender for Endpoint, Cloud Discovery to Defender for Cloud Apps, and sensitivity labels to Purview.",
      "source": "MS365 · Question 25 — Answer key",
      "id": 25
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False On Monday morning, many users at Northwind Traders report that they can't send email from Outlook. The administrator also wants details about a feature that Microsoft plans to retire next quarter. **Statement:** The administrator should check **Message center** in the Microsoft 365 admin center for the current email problem, and **Service health** for the upcoming feature retirement.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(Service health and Message center)* — The statement has them reversed. Service health shows current incidents and advisories. Message center announces planned changes, new features, and retirements.",
      "source": "MS365 · Question 26 — Answer key",
      "id": 26
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "An external auditor working for Woodgrove Bank asks for Microsoft's independent audit reports, such as ISO/IEC 27001 and SOC 2, covering the Microsoft 365 services the bank uses. Where should the bank's compliance officer get these documents?",
      "options": [
        "Microsoft Purview Compliance Manager",
        "The Microsoft Service Trust Portal",
        "Microsoft Priva",
        "Microsoft Secure Score"
      ],
      "correct": 1,
      "explanation": "*(Service Trust Portal)* — The Service Trust Portal publishes Microsoft's independent audit reports and compliance documents. Compliance Manager assesses your own compliance posture, Priva handles privacy management, and Secure Score measures security posture.",
      "source": "MS365 · Question 27 — Answer key",
      "id": 27
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False During a widespread Exchange Online outage, Fabrikam's monthly uptime for the service fell below the financially backed Service Level Agreement (SLA). **Statement:** Microsoft automatically applies the service credit to Fabrikam's next invoice, so the administrator doesn't need to take any action.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(SLA)* — To receive a service credit, the customer must submit a claim within the timeframe the SLA defines. Credits aren't applied automatically.",
      "source": "MS365 · Question 28 — Answer key",
      "id": 28
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Contoso plans to give Microsoft 365 Copilot to 200 employees so that they can use it with their work data in Word, Excel, PowerPoint, Outlook, and Teams. Which two licensing conditions must be met for each of these employees? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "The employee has a Microsoft Entra ID P2 license",
        "The employee has a Microsoft Defender for Endpoint Plan 2 license",
        "The employee has a qualifying base license, such as Microsoft 365 E3 or Microsoft 365 Business Standard",
        "The employee has a Visio Plan 2 license",
        "The employee is assigned a Microsoft 365 Copilot add-on license"
      ],
      "correct": [
        2,
        4
      ],
      "explanation": "*(Copilot licensing)* — Microsoft 365 Copilot is an add-on license that requires a qualifying base license, such as Microsoft 365 E3/E5 or Business Standard/Premium.",
      "source": "MS365 · Question 29 — Answer key",
      "id": 29
    },
    {
      "topic": "Microsoft 365",
      "session": "Part A — Medium",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False After deploying Microsoft 365 Copilot, Contoso's legal team worries that Copilot will let any licensed user see confidential documents from every SharePoint site in the tenant. **Statement:** Microsoft 365 Copilot only returns organizational content that the signed-in user already has permission to access; it doesn't grant users any new permissions.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(Copilot and permissions)* — Copilot works through Microsoft Graph and only uses content the user can already access. It exposes existing oversharing, but it doesn't create new access.",
      "source": "MS365 · Question 30 — Answer key",
      "id": 30
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Contoso has 8,000 users in a single on-premises Active Directory forest and is moving to Microsoft 365 by using Microsoft Entra Connect. The requirements are: - Users sign in to Microsoft 365 with their on-premises credentials. - On-premises sign-in hour restrictions, account lockouts, and disabled accounts must be enforced at the moment a user signs in to Microsoft 365. - Security policy forbids storing any form of password hash in the cloud. - The company won't deploy or maintain AD FS or Web Application Proxy servers. Which sign-in method should Contoso configure?",
      "options": [
        "Password hash synchronization with Seamless SSO",
        "Pass-through authentication with Seamless SSO",
        "Federation with AD FS",
        "Cloud-only accounts with security defaults"
      ],
      "correct": 1,
      "explanation": "*(Choosing a sign-in method)* — Pass-through authentication checks passwords against AD in real time, so logon hours, lockouts, and disabled accounts are enforced. It stores no hashes in the cloud and needs only lightweight agents. Password hash sync stores hashes, and AD FS breaks the no-AD FS rule.",
      "source": "MS365 · Question 31 — Answer key",
      "id": 31
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Fabrikam uses Microsoft Entra Connect with pass-through authentication. Its only Authentication Agent runs on the Entra Connect server. Last month, that server was offline for maintenance, and nobody could sign in to Microsoft 365. The CISO now requires that: - Users can still sign in if any single on-premises server fails. - Microsoft Entra ID Protection can detect users whose credentials appear in leaked-credential lists. Fabrikam has no policy against synchronizing password hashes. Which two actions should you take? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "Install additional pass-through Authentication Agents on other servers",
        "Enable Seamless SSO",
        "Convert the domain to federated authentication with AD FS",
        "Enable password hash synchronization in Microsoft Entra Connect",
        "Turn on security defaults"
      ],
      "correct": [
        0,
        3
      ],
      "explanation": "*(PTA resilience and leaked credentials)* — Extra Authentication Agents give pass-through authentication high availability. Password hash sync is required for leaked-credential detection, and it can also serve as a backup sign-in method.",
      "source": "MS365 · Question 32 — Answer key",
      "id": 32
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "To prepare for disaster recovery, Litware has installed a second Microsoft Entra Connect Sync server in staging mode, with the same configuration as its active server. Before relying on it, the identity team reviews how the staging server behaves. Which statement about the staging server is correct?",
      "options": [
        "It exports changes to Microsoft Entra ID in parallel with the active server, so the two servers share the synchronization load",
        "It runs no import or synchronization steps until it's activated, so its configuration can't be checked before the active server fails",
        "It synchronizes password hashes to Microsoft Entra ID so that passwords stay current during an outage, but it doesn't export any other attribute changes",
        "It imports and synchronizes data but doesn't export changes; password hash sync and password writeback stay inactive until staging mode is turned off"
      ],
      "correct": 3,
      "explanation": "*(Staging mode)* — A staging server runs import and sync but no exports. Password hash sync and password writeback stay inactive until staging mode is turned off.",
      "source": "MS365 · Question 33 — Answer key",
      "id": 33
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Contoso, which already synchronizes its own forest with Microsoft Entra Connect Sync, has acquired Fabrikam. Fabrikam's Active Directory forest has no network connectivity or trust with Contoso's forest, and there are no plans to connect the two networks. Fabrikam's users must be synchronized into Contoso's existing Microsoft Entra tenant through a lightweight installation that is highly available through multiple agents. What should Contoso deploy for Fabrikam's forest?",
      "options": [
        "A second Microsoft Entra Connect Sync server in Fabrikam's forest that exports Fabrikam's objects to the same tenant",
        "A two-way forest trust, so that Contoso's existing Entra Connect Sync server can read Fabrikam's forest",
        "Microsoft Entra Cloud Sync provisioning agents on several Fabrikam servers",
        "Nothing; invite every Fabrikam user to Contoso's tenant as a B2B guest instead"
      ],
      "correct": 2,
      "explanation": "*(Cloud Sync)* — Entra Cloud Sync uses lightweight agents, supports several active agents for high availability, fits disconnected forests, and can coexist with Connect Sync in the same tenant. Multiple Connect Sync servers connected to one tenant aren't supported, except a staging server. A forest trust requires network connectivity.",
      "source": "MS365 · Question 34 — Answer key",
      "id": 34
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Two years ago, Northwind Traders created 300 cloud-only Microsoft 365 accounts (for example, ben@northwindtraders.com) that now hold mailboxes and OneDrive data. Matching user accounts already exist in on-premises Active Directory. The company is deploying Microsoft Entra Connect Sync so that these users will be managed from on-premises AD. The existing cloud accounts must be linked to the on-premises accounts during the first synchronization, without creating duplicates or losing data. What should the administrator do before the first synchronization?",
      "options": [
        "Make sure each on-premises account's primary SMTP address (or UPN) matches its cloud account, so that Entra Connect soft-matches the accounts",
        "Delete the cloud accounts and empty the recycle bin, so that Entra Connect can create new synchronized accounts with the same names",
        "Install Entra Connect in staging mode and leave it there permanently, so that the cloud accounts are never overwritten",
        "Convert the cloud accounts to guest accounts, so that Entra Connect links them to the on-premises accounts as external identities"
      ],
      "correct": 0,
      "explanation": "*(Soft match)* — Matching on primary SMTP address or UPN links existing cloud accounts to on-premises accounts during the first sync, so no duplicates are created. Deleting the cloud accounts would destroy their data.",
      "source": "MS365 · Question 35 — Answer key",
      "id": 35
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Tailspin Toys uses Microsoft Entra Connect Sync with OU-based filtering to synchronize every account in the **Staff** organizational unit. A group of contractors in that OU must lose access to Microsoft 365 and be removed from Microsoft Entra ID. Their on-premises accounts must stay enabled, because they still use an on-premises line-of-business application. What should the administrator do?",
      "options": [
        "Delete the contractors' accounts in the Microsoft 365 admin center; Entra Connect will then stop synchronizing them",
        "Disable the contractors' accounts in Active Directory Users and Computers and run a delta sync",
        "Move the contractors' accounts to an OU that's outside the synchronization scope, and run a sync cycle",
        "Remove the contractors' Microsoft 365 licenses and block their sign-in in the Microsoft 365 admin center"
      ],
      "correct": 2,
      "explanation": "*(Sync scope)* — Taking objects out of sync scope makes Entra Connect delete them from Entra ID (they're soft-deleted first) while the AD accounts stay enabled. Synced objects are managed on-premises, so deleting them in the admin center doesn't work. Disabling the accounts breaks the on-premises app. Removing licenses leaves the accounts in Entra ID.",
      "source": "MS365 · Question 36 — Answer key",
      "id": 36
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "A security audit at Contoso found that many users choose passwords built on the company name, such as \"Contoso2026!\" or \"C0nt0so#1\". Contoso wants to block the company name and common variations of it when users change passwords in the cloud **and** when they change passwords on domain-joined computers in on-premises Active Directory. Users are synchronized with Microsoft Entra Connect, and everyone has Microsoft Entra ID P1. What should the administrator do?",
      "options": [
        "Create a fine-grained password policy in Active Directory that requires 20-character, complex passwords for all users",
        "Turn on security defaults, which apply Microsoft's global banned password list to cloud users and to on-premises domain controllers",
        "Create a Conditional Access policy that requires MFA whenever a user changes or resets a password in the cloud or on-premises",
        "Add the terms to the custom banned password list in Microsoft Entra Password Protection, and deploy its proxy service and DC agent on-premises"
      ],
      "correct": 3,
      "explanation": "*(Password Protection)* — The custom banned password list (P1) blocks company terms and their variations. The proxy service and DC agent extend the same policy to on-premises AD password changes.",
      "source": "MS365 · Question 37",
      "id": 37
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Fabrikam has configured self-service password reset (SSPR) for all users with a policy that requires only one authentication method and allows security questions. A Global Administrator who has registered only security questions forgets her password and tries to use SSPR. **Statement:** She can reset her password by answering her security questions, because administrator accounts follow the same SSPR policy as all other users.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(SSPR for administrators)* — Administrator roles use a separate, stronger policy that requires two methods, and security questions aren't allowed for administrators.",
      "source": "MS365 · Question 38",
      "id": 38
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Coho Winery turned on security defaults when it first subscribed to Microsoft 365. It has now bought Microsoft 365 Business Premium, which includes Microsoft Entra ID P1, and wants a Conditional Access policy that requires a compliant device for members of the Finance group. **Statement:** Coho Winery must turn off security defaults before it can enable the Conditional Access policy, and it should recreate the protections that security defaults provided (such as MFA and blocking legacy authentication) with Conditional Access policies.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(Security defaults vs. Conditional Access)* — Security defaults and Conditional Access policies can't be used together. You turn off security defaults and rebuild their protections with Conditional Access.",
      "source": "MS365 · Question 39",
      "id": 39
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Litware plans a Conditional Access policy that requires MFA for all users and all cloud apps. The identity team wants to: 1. Understand how the policy will affect users before it's enforced. 2. Make sure the organization can't be locked out of the tenant if the policy is misconfigured. Which two actions should the team take? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "Assign the policy to the Global Administrators group only, and permanently leave all other users out of scope",
        "Create the policy in report-only mode, and review the sign-in logs and Conditional Access insights before turning it on",
        "Turn on per-user MFA for every account at the same time as the policy",
        "Delete all existing Conditional Access policies before creating the new one",
        "Exclude at least one dedicated emergency access (break-glass) account, protected by phishing-resistant authentication such as a FIDO2 security key, from the policy"
      ],
      "correct": [
        1,
        4
      ],
      "explanation": "*(Safe CA rollout)* — Report-only mode shows the impact without enforcing anything. Excluding at least one emergency access account, protected by phishing-resistant authentication, prevents a tenant lockout.",
      "source": "MS365 · Question 40",
      "id": 40
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Woodgrove Bank wants Microsoft Entra ID to respond automatically to identity risk: - When Microsoft finds that a user's credentials have been leaked, the user must perform a secure password change at the next sign-in. - When a sign-in comes from an anonymous IP address (for example, a Tor exit node) or has unfamiliar sign-in properties, the user must complete MFA for that sign-in. Which configuration meets both requirements?",
      "options": [
        "A Conditional Access policy that uses the user risk condition and requires a secure password change, and another that uses the sign-in risk condition and requires MFA; this requires Microsoft Entra ID P2",
        "A Conditional Access policy that uses the sign-in risk condition and requires a password change, and another that uses the user risk condition and requires MFA; this requires Microsoft Entra ID P1",
        "A Conditional Access policy that blocks a named location containing known Tor exit-node IP ranges, plus a policy that requires MFA for all sign-ins; this requires Microsoft Entra ID P1",
        "Security defaults combined with self-service password reset for all users; this works with Microsoft Entra ID Free"
      ],
      "correct": 0,
      "explanation": "*(Risk-based Conditional Access)* — Leaked credentials raise user risk, which calls for a secure password change. Anonymous IPs and unfamiliar sign-in properties raise sign-in risk, which calls for MFA. Risk conditions require Entra ID P2.",
      "source": "MS365 · Question 41",
      "id": 41
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Contoso has offices in Paris, Toronto, and Sydney. The Paris help desk must be able to reset passwords only for users who work in Paris, and the set of users they manage must update automatically whenever a user's **City** attribute changes to or from \"Paris\". All administrators have Microsoft Entra ID P1 licenses. What should you do?",
      "options": [
        "Create a dynamic security group whose rule matches users in Paris, and assign the Helpdesk Administrator role to that group",
        "Assign the Paris help desk the Helpdesk Administrator role for the whole tenant, and create a Conditional Access policy that lets them sign in only from the Paris office",
        "Create an administrative unit with a dynamic membership rule on the City attribute, and assign the Paris help desk the Helpdesk Administrator role scoped to it",
        "Create a restricted management administrative unit for Paris users, and add the Paris help desk staff to it as members so that they can manage the other members"
      ],
      "correct": 2,
      "explanation": "*(Administrative units)* — Administrative units scope a role to a subset of users, and they support dynamic membership rules. Role-assignable groups can't be dynamic, and assigning a role to a group doesn't limit its scope. Restricted management AUs protect objects; they don't delegate administration.",
      "source": "MS365 · Question 42",
      "id": 42
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "After an audit, Woodgrove Bank's CISO requires that nobody hold the Global Administrator role permanently. Administrators must request the role when they need it, give a business justification, get approval from a second administrator, complete MFA when activating the role, and lose the role automatically after four hours. Which solution meets the requirement, and what licensing does it need?",
      "options": [
        "A Conditional Access policy that requires phishing-resistant MFA whenever a user with a directory role signs in; Microsoft Entra ID P1",
        "Microsoft Entra Privileged Identity Management with eligible role assignments; Microsoft Entra ID P2 (or Microsoft Entra ID Governance)",
        "Administrative units with scoped, permanent role assignments that are reviewed every month; Microsoft Entra ID P1",
        "Security defaults; Microsoft Entra ID Free"
      ],
      "correct": 1,
      "explanation": "*(PIM)* — PIM provides eligible, just-in-time role activation with approval, justification, MFA, and a time limit. It requires Entra ID P2 or Entra ID Governance.",
      "source": "MS365 · Question 43 — Answer key",
      "id": 43
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "At Fabrikam, the identity operations team must configure SAML single sign-on for new SaaS apps from the Microsoft Entra app gallery, assign users and groups to those apps, and grant tenant-wide admin consent for the delegated permissions the apps request. Company policy says the team must not be able to manage Microsoft Entra application proxy or any directory role assignments, and must be given the least privileged built-in role. Which role should be assigned?",
      "options": [
        "Global Administrator",
        "Application Administrator",
        "Privileged Role Administrator",
        "Cloud Application Administrator"
      ],
      "correct": 3,
      "explanation": "*(App administration roles)* — Cloud Application Administrator manages enterprise apps and app registrations, including SSO, assignments, and admin consent for delegated permissions, but not application proxy. Application Administrator also includes application proxy. Privileged Role Administrator manages role assignments.",
      "source": "MS365 · Question 44 — Answer key",
      "id": 44
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Contoso runs an internal expense-reporting web app on an on-premises IIS server that uses Integrated Windows Authentication. Remote employees must reach it from anywhere without a VPN. Users must be pre-authenticated by Microsoft Entra ID (so that Conditional Access and MFA apply) before any traffic reaches the internal network, and the network team won't open any inbound firewall ports. What should the administrator deploy?",
      "options": [
        "Microsoft Entra application proxy, with a connector on an internal server and Kerberos constrained delegation for single sign-on",
        "A site-to-site VPN between the office network and an Azure virtual network, with the app published to remote users through the VPN gateway",
        "A reverse proxy in a perimeter network (DMZ) that publishes the web server to the internet over HTTPS, with inbound port 443 open",
        "Password writeback in Microsoft Entra Connect, so that users can use their cloud passwords for the on-premises app"
      ],
      "correct": 0,
      "explanation": "*(Application proxy)* — Application proxy uses an outbound-only connector, pre-authenticates users with Entra ID (so Conditional Access and MFA apply), and uses Kerberos constrained delegation for Integrated Windows Authentication SSO.",
      "source": "MS365 · Question 45",
      "id": 45
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Contoso and Fabrikam are partners with separate Microsoft Entra tenants. They want to: - Work together in Microsoft Teams **shared channels**, with users reaching the channels from their own home tenant, without being added as guests. - Avoid prompting Fabrikam users for MFA again in Contoso when they have already completed MFA in their home tenant. Which two settings should Contoso configure for Fabrikam in its cross-tenant access settings? Fabrikam will configure matching settings on its side. **(Choose two.)**",
      "options": [
        "Block B2B collaboration for Fabrikam",
        "Teams external access for Fabrikam's domain only",
        "Inbound B2B direct connect for Fabrikam's users",
        "Inbound trust settings that trust multifactor authentication from Fabrikam's tenant",
        "An allow list for SharePoint \"Anyone\" links for Fabrikam's domain"
      ],
      "correct": [
        2,
        3
      ],
      "explanation": "*(Cross-tenant access)* — Teams shared channels use B2B direct connect, configured inbound in the resource tenant and outbound in the home tenant. Inbound trust settings accept MFA claims from the partner tenant. Teams external access isn't a cross-tenant access setting.",
      "source": "MS365 · Question 46 — Answer key",
      "id": 46
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Relecloud works with dozens of external consulting firms. Consultants must be able to request access to a bundle that contains a Teams team, a SharePoint site, and an enterprise application. A Relecloud sponsor must approve each request, access must expire automatically after 90 days unless it's renewed, and guests whose access has expired must be removed from the directory automatically. What should Relecloud implement?",
      "options": [
        "Invite each consultant manually as a B2B guest, add them to the resources, and set a calendar reminder to remove them after 90 days",
        "Enable Teams external access for each consulting firm's domain, and share the SharePoint site with \"Anyone\" links that expire after 90 days",
        "Microsoft Entra entitlement management, with an access package and a connected organization for each consulting firm",
        "Create a dynamic group that includes all users whose userType is Guest, and assign the group to the three resources"
      ],
      "correct": 2,
      "explanation": "*(Entitlement management)* — Access packages bundle resources and support connected organizations, approvals, expiration, and automatic removal of guests. Entitlement management requires Entra ID P2 or Entra ID Governance.",
      "source": "MS365 · Question 47 — Answer key",
      "id": 47
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Contoso's organization-level external sharing setting for SharePoint is **New and existing guests**. The owner of the Marketing site asks for \"Anyone\" links on that one site, so that press kits can be shared without sign-in. **Statement:** The SharePoint administrator can't enable \"Anyone\" links for the Marketing site without first changing the organization-level setting to **Anyone**, because a site's sharing setting can't be more permissive than the organization-level setting.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(SharePoint sharing)* — A site's sharing setting can match the organization-level setting or be more restrictive, but never more permissive.",
      "source": "MS365 · Question 48",
      "id": 48
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Fabrikam uses group-based licensing. The **All Sales** group and the **Sales Managers** group are both configured to assign the Microsoft 365 E5 license. Megan is a member of both groups. **Statement:** Megan consumes only one Microsoft 365 E5 license, even though the license is assigned to her through two groups.",
      "options": [
        "True",
        "False"
      ],
      "correct": 0,
      "explanation": "*(Group-based licensing)* — When the same license comes from several groups (or a direct assignment), it's consumed only once.",
      "source": "MS365 · Question 49 — Answer key",
      "id": 49
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "At Proseware, a finance analyst must buy additional subscriptions, view and download invoices, and manage payment methods. A help desk technician must assign and remove product licenses for existing users (including setting their usage location), but must not be able to create or delete users or buy subscriptions. Which role assignment follows the principle of least privilege?",
      "options": [
        "Finance analyst: Global Administrator; help desk technician: User Administrator",
        "Finance analyst: Billing Administrator; help desk technician: License Administrator",
        "Finance analyst: License Administrator; help desk technician: Billing Administrator",
        "Finance analyst: Billing Administrator; help desk technician: User Administrator"
      ],
      "correct": 1,
      "explanation": "*(Billing vs. license roles)* — Billing Administrator handles purchases, subscriptions, invoices, and payment methods. License Administrator assigns and removes licenses and edits usage location, but can't create users or buy anything. User Administrator can create and delete users, which is more than the technician needs.",
      "source": "MS365 · Question 50",
      "id": 50
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Adatum bought its Microsoft 365 subscription directly from Microsoft. The subscription wasn't renewed because the billing administrator left the company. Twelve days after the end date, users say they can still sign in and work normally. The new IT manager asks what will happen next if nobody acts. Which statement is correct?",
      "options": [
        "The subscription has already been deleted; users can still work only because their credentials and files are cached locally, and the data can't be recovered",
        "The subscription is in the Disabled stage; users have read-only access to their files and email, and all data will be permanently deleted 12 days from now",
        "All customer data was deleted on the end date; users can still sign in only because Microsoft Entra ID accounts are retained for 30 days after a subscription ends",
        "It's in the Expired stage: users keep normal access and an admin can reactivate it; if nobody does, it becomes Disabled (only admins can access and back up data), then Deleted"
      ],
      "correct": 3,
      "explanation": "*(Subscription lifecycle)* — A subscription goes Active → Expired (users keep access, and an admin can reactivate) → Disabled (only admins can access and back up data) → Deleted. For most offers, Expired lasts about 30 days and Disabled about 90; some volume licensing offers differ.",
      "source": "MS365 · Question 51",
      "id": 51
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Adatum's security operations team suspects that attackers who compromised a workstation are running reconnaissance against on-premises Active Directory and trying pass-the-ticket and Kerberoasting attacks against the domain controllers. The team wants these on-premises identity attacks detected and correlated with endpoint and email alerts in the Microsoft Defender portal. What should be deployed?",
      "options": [
        "Microsoft Defender for Identity sensors on the domain controllers",
        "Safe Attachments policies in Microsoft Defender for Office 365",
        "Cloud Discovery in Microsoft Defender for Cloud Apps",
        "The Microsoft Purview Information Protection scanner"
      ],
      "correct": 0,
      "explanation": "*(Defender for Identity)* — Defender for Identity sensors on domain controllers detect on-premises identity attacks, and Defender XDR correlates those alerts with endpoint and email alerts.",
      "source": "MS365 · Question 52",
      "id": 52
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "As part of its Zero Trust program, Fabrikam implements three controls: 1. Conditional Access policies that evaluate user identity, location, device compliance, and sign-in risk on every access request. 2. Privileged Identity Management, so that administrators get just-in-time, time-limited role activation. 3. Network segmentation, end-to-end encryption, and Microsoft Defender XDR analytics that detect lateral movement and limit the blast radius of an attack. Which option correctly maps each control to a Zero Trust principle?",
      "options": [
        "1 = Use least privilege access; 2 = Assume breach; 3 = Verify explicitly",
        "1 = Assume breach; 2 = Verify explicitly; 3 = Use least privilege access",
        "1 = Verify explicitly; 2 = Use least privilege access; 3 = Assume breach",
        "1 = Verify explicitly; 2 = Assume breach; 3 = Use least privilege access"
      ],
      "correct": 2,
      "explanation": "*(Zero Trust)* — Verify explicitly means using every available signal on each request. Least privilege means just-in-time, just-enough access. Assume breach means segmentation, encryption, and analytics to limit the blast radius.",
      "source": "MS365 · Question 53 — Answer key",
      "id": 53
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Litware's legal department has two requirements: 1. Documents about a planned merger must stay protected so that only Litware employees can open them, even after a file is downloaded, copied to a USB drive, or forwarded outside the company. 2. Users who try to share any document that contains credit card numbers with external recipients from SharePoint, OneDrive, or Outlook must see a policy tip and be blocked. Which two Microsoft Purview capabilities should be used? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "A sensitivity label that applies encryption and limits access to Litware users",
        "A retention label that declares the documents as records",
        "A Communication Compliance policy",
        "An eDiscovery hold on the legal department's mailboxes",
        "A data loss prevention (DLP) policy for the credit card number sensitive information type"
      ],
      "correct": [
        0,
        4
      ],
      "explanation": "*(Information protection)* — Encryption from a sensitivity label travels with the file wherever it goes. DLP detects sensitive information types and blocks sharing with policy tips.",
      "source": "MS365 · Question 54 — Answer key",
      "id": 54
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "In Microsoft Purview, two settings apply to the same email message at Contoso: - A retention policy for Exchange mailboxes that deletes items 3 years after they're created (delete-only, with no retention period). - A retention label on the message that retains it for 7 years after creation and then deletes it. A user deletes the message 4 years after it was created. What happens?",
      "options": [
        "The message was already permanently deleted at year 3, because when settings conflict, the shortest deletion period always wins",
        "The message is kept indefinitely, because two conflicting retention settings apply to it and Purview can't determine which end date to use",
        "The retention label is ignored, because retention policies always take precedence over retention labels on the same item",
        "The message is retained (and still discoverable with eDiscovery) until year 7, then permanently deleted, because retention wins over deletion"
      ],
      "correct": 3,
      "explanation": "*(Principles of retention)* — Retention wins over deletion. The delete action is suspended while the label's retention period applies, so the message is retained until year 7 and then deleted.",
      "source": "MS365 · Question 55 — Answer key",
      "id": 55
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Trey Research's legal counsel has been notified of a lawsuit involving three employees. All existing and future email, Teams chats, and OneDrive files for those three employees must be preserved, even if they delete them, and the legal team must be able to search the preserved content and export the results for outside counsel. No other employees should be affected. What should the compliance administrator do?",
      "options": [
        "Create an eDiscovery case, place the three employees' mailboxes and OneDrive accounts on hold, then search and export the content",
        "Create an organization-wide retention policy that retains all mailbox, Teams, and OneDrive content for 10 years, and search it later when needed",
        "Create a Communication Compliance policy that captures and reviews all of the three employees' email and Teams messages",
        "Create an Insider Risk Management policy that detects data leaks by the three employees"
      ],
      "correct": 0,
      "explanation": "*(eDiscovery)* — Case holds preserve content for specific custodians: mailboxes (including Teams chats) and OneDrive. The content can then be searched and exported. An organization-wide retention policy would affect every employee.",
      "source": "MS365 · Question 56",
      "id": 56
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False Contoso's HR department reports that a senior engineer has resigned. The security team wants to detect whether he downloads unusually large numbers of files from SharePoint or copies sensitive files to USB storage before his last day, using the resignation date from the HR system as the trigger. **Statement:** The best Microsoft Purview solution for this requirement is a Communication Compliance policy.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(Insider Risk Management)* — Insider Risk Management, with its data theft by departing users template and an HR connector, fits this scenario. Communication Compliance monitors messages for policy violations.",
      "source": "MS365 · Question 57",
      "id": 57
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "Two weeks after Contoso deployed Microsoft 365 Copilot, a Sales employee asked Copilot about \"compensation bands\" and received a summary that included salary data from an HR SharePoint site. The investigation shows that the HR site was shared years ago with **Everyone except external users**. The CIO wants to fix the root cause, keep Copilot available, and find any other sites with the same problem. What should the administrator do?",
      "options": [
        "Remove the Sales employee's Microsoft 365 Copilot license, so that Copilot can no longer surface the HR site's content to that user",
        "Remove the Everyone except external users permission from the HR site, and use data access governance reports to find other overshared sites",
        "Turn off Microsoft 365 Copilot for the whole tenant until every SharePoint site has been reviewed, relabeled, and approved by HR",
        "Create a Conditional Access policy that blocks Microsoft 365 Copilot for all users in the Sales department until HR approves"
      ],
      "correct": 1,
      "explanation": "*(Copilot oversharing)* — Copilot honors existing permissions, so the real cause is the overshared site. Fix the permissions and use data access governance reports to find other overshared sites. Removing licenses or blocking Copilot leaves the overshared content in place.",
      "source": "MS365 · Question 58",
      "id": 58
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— True or False While Contoso fixes the permissions on a large SharePoint site, the SharePoint administrator turns on **Restricted Content Discovery** for the site so that its content stops appearing in Microsoft 365 Copilot responses and organization-wide search results. **Statement:** Turning on Restricted Content Discovery also removes users' existing permissions to the site, so users who previously had access can no longer open its documents directly.",
      "options": [
        "True",
        "False"
      ],
      "correct": 1,
      "explanation": "*(Restricted Content Discovery)* — Restricted Content Discovery only hides a site's content from Copilot and organization-wide search. It doesn't change permissions, so users with access can still open the files.",
      "source": "MS365 · Question 59",
      "id": 59
    },
    {
      "topic": "Microsoft 365",
      "session": "Part B — Hard",
      "origin": "Microsoft 365 Practice Exam",
      "question": "— Choose two Fabrikam's HR department wants a custom agent that answers employee questions about HR policies by using content in an HR SharePoint site, and that can open a ticket in the company's IT service management system through a connector. The Power Platform administrator must also make sure that makers can't build agents that use unapproved connectors, such as consumer social media connectors. Which two components should be used? Each correct answer presents part of the solution. **(Choose two.)**",
      "options": [
        "Microsoft Entra Connect attribute-based filtering",
        "An agent built in Microsoft Copilot Studio, with the HR SharePoint site as a knowledge source and a connector action that creates tickets",
        "Data policies in the Power Platform admin center that block unapproved connectors in the environment where agents are built",
        "A Microsoft Purview retention policy for the HR SharePoint site",
        "The Exchange Administrator role assigned to the HR team"
      ],
      "correct": [
        1,
        2
      ],
      "explanation": "*(Agents and governance)* — Copilot Studio builds custom agents with knowledge sources and connector actions. Data policies in the Power Platform admin center classify or block connectors, and agents must comply with them.",
      "source": "MS365 · Question 60 — Answer key",
      "id": 60
    }
  ]
};

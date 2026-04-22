# 5PS Partner Intelligence Assessment
## APAC Batch: NTC Integration, Data Connect Technologies, Centrics, Imprerium, Evvo Labs, Firstwave
**Date:** 22 April 2026 | **Analyst:** OpenCode for Isabella Huber, Partner Manager -- Cloudflare DACH

> **Important Note:** All 6 companies in this batch are headquartered in **Asia-Pacific (Singapore/Australia)**, not in the DACH region. Assessment is conducted regardless but geography is flagged throughout. "Imprerium" appears to be a misspelling of **Imperium Solutions Pte Ltd** (Singapore) -- profiled under that assumption.

---

## 5PS Profile: NTC Integration

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | NTC Integration Pte Ltd (subsidiary of Aidas Group) |
| **HQ** | Singapore (Blk 1001 Jalan Bukit Merah, Redhill Industrial Estate) |
| **Employees** | ~150+ (across Aidas Group) |
| **Revenue** | Not disclosed (private) |
| **Website** | https://ntc.com.sg |
| **Founded** | 1994 (30+ years) |
| **Certifications** | ISO 27001:2013 |
| **Key Contacts** | Wilson Ng (Managing Director/Founder), Keith Chua (Executive Director/Co-Founder) |
| **Engagement Type** | VAR Partner / MSP Partner |
| **Existing CF Relationship** | None found |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 6/10 | Dedicated cybersecurity pillar (endpoint, email, CASB, DLP, firewall) but not a pure-play security company; also covers data centre and hybrid cloud broadly |
| P2 | Cloud-Native Approach | 6/10 | Microsoft 365, Azure & AWS migration, Cloud Security-as-a-Service, DRaaS -- hybrid approach |
| P3 | Managed Services | 7/10 | 8x5 and 24x7 service desk, proactive monitoring, backup, aiCARE Shield managed security suite |
| P4 | Services-to-License Ratio | 5/10 | Balanced mix of hardware resale (server/storage) and managed services; aiCARE Shield is recurring revenue |
| P5 | Disruptor Mindset | 4/10 | Established 30-year company, traditional vendor portfolio (Fortinet, Palo Alto, Cisco); not overtly disruptive |
| +1 | No Competitor Lock-In | 3/10 | Fortinet, Palo Alto Networks, Check Point, Sophos all in portfolio -- 4 direct CF competitors in firewall/SASE space |
| | **Overall Score** | **4.5/10** | Weighted: (6*2+6+7*2+5+4+3*3)/10 = 4.7 -> 4.5 |

**Red Flag Applied:** 4+ direct competitors at established level = max score capped at 4.5/10

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | No | -- | NONE | Not found in portfolio |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | No | -- | NONE | |
| Imperva/Thales | No | -- | NONE | |
| Netskope | No | -- | NONE | |
| Palo Alto (Prisma/SASE) | **Yes** | Established | **HIGH** | Firewall/NGFW partner |
| Fortinet (FortiSASE/Gate/Web) | **Yes** | Established | **HIGH** | Core firewall vendor |
| Cisco (Umbrella/Duo/SASE) | **Yes** | Established | **HIGH** | Networking & security |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | **Yes** | Established | **MEDIUM** | Endpoint & firewall |
| Check Point | **Yes** | Established | **HIGH** | Firewall/security gateway |

**Total Direct Conflicts:** 5 vendors (Palo Alto, Fortinet, Cisco, Check Point = HIGH; Sophos = MEDIUM)
**Conflict Summary:** Heavy legacy firewall/NGFW vendor stack with 4 HIGH-conflict vendors. Deeply entrenched in traditional perimeter security model.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| Email Security (Area 1) | Primary | aiCARE Shield Email Protection could be complemented/replaced by CF email security |
| Cloudflare Gateway (SWG) | Secondary | Cloud web filtering to complement existing firewall stack |
| Cloudflare Access (ZTNA) | Secondary | VPN replacement for their managed services customers |
| WAF | Secondary | Web application protection for customer portals |
| CDN / DNS | Expansion | Basic performance and DNS security layer |

**Recommended Land Deal:** Lead with Email Security (Area 1) alongside their existing aiCARE Shield email product -- it's the least conflicting entry point given their deep firewall vendor relationships.

**Recommended Expand Path:** After email security engagement, expand into Gateway (SWG) and Access (ZTNA) to gradually shift from traditional firewall to cloud-first security.

### Entry Strategy

**Recommended Approach:** Challenging entry due to 5 competing vendors deeply embedded. Best angle is a complementary approach -- position Cloudflare email security and DNS as layers that enhance their existing stack rather than replace. Target Wilson Ng (founder) with a value proposition around differentiated managed services revenue through aiCARE Shield + Cloudflare.

**Priority:** Langfristig (6+ months) -- heavy competitor lock-in makes this a slow-build engagement

**Outreach Message (English):**

Hi Wilson / Keith,

my name is Isabella, I'm a Partner Manager at Cloudflare covering the APAC region.

I've been following NTC Integration's impressive 30-year journey and your aiCARE Shield managed security suite caught my attention. With your strong managed services DNA and 1,000+ customer base, I'd like to explore how Cloudflare's email security and Zero Trust platform could enhance your aiCARE offerings -- particularly as customers increasingly ask for cloud-delivered security that complements your existing Fortinet and Palo Alto deployments. Would you be open to a 20-minute intro call to explore potential collaboration?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

## 5PS Profile: Data Connect Technologies

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | Data Connect Technologies Pte Ltd (wholly owned subsidiary of Konica Minolta Business Solutions Asia) |
| **HQ** | Singapore (33 Ubi Avenue 3, Vertex Tower A) |
| **Employees** | ~82-118 |
| **Revenue** | ~US$2M (unverified) |
| **Website** | https://d-connect.net |
| **Founded** | 2003 |
| **Certifications** | ISO/IEC 27001:2022 (TUV SUD, April 2026), CSA Cyber Trust Mark, CSRO SOC License |
| **Key Contacts** | Daisuke Mori (Managing Director), Wendy Lee (Head of Sales), Jun Choo (Head of Technical Ops) |
| **Engagement Type** | **Existing CF Partner** (logo on website) / MSSP Partner |
| **Existing CF Relationship** | **Yes -- Cloudflare logo displayed on homepage and partners page** |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 8/10 | Deep cybersecurity practice: 24/7 SOC, MDR, VAPT, CASB, DLP, SIEM (Splunk/Sentinel), NIST CSF-aligned SecOps |
| P2 | Cloud-Native Approach | 7/10 | AWS, Azure, GCP CloudOps practice; IaC; cloud monitoring; hybrid cloud integration |
| P3 | Managed Services | 9/10 | Full MSSP: 24/7 SOC, managed EDR, SIEM management, ITOps/CloudOps/SecOps/AIOps, CSRO-licensed SOC |
| P4 | Services-to-License Ratio | 7/10 | Services-led model with managed security, CloudOps, ITOps as primary revenue; some hardware through Konica Minolta |
| P5 | Disruptor Mindset | 6/10 | Growth-oriented (3x Fastest Growing Company awards), 48+ vendor partnerships show willingness to diversify, but Konica Minolta ownership adds conservatism |
| +1 | No Competitor Lock-In | 3/10 | Palo Alto, Fortinet, Zscaler, Check Point, F5, Forcepoint, Menlo Security -- 7 direct CF competitors in portfolio |
| | **Overall Score** | **5.5/10** | Weighted: (8*2+7+9*2+7+6+3*3)/10 = 5.6 -> 5.5 |

**Note:** Despite strong operational scores, heavy competitor lock-in (7 direct CF competitors) severely limits overall score.

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | **Yes** | Partner | **HIGH** | SSE/SASE competitor |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | **Yes** | Partner | **HIGH** | WAF/ADC competitor |
| Imperva/Thales | No | -- | NONE | |
| Netskope | No | -- | NONE | |
| Palo Alto (Prisma/SASE) | **Yes** | Partner | **HIGH** | NGFW/SASE competitor |
| Fortinet (FortiSASE/Gate/Web) | **Yes** | Partner | **HIGH** | Firewall/SASE competitor |
| Cisco (Umbrella/Duo/SASE) | **Yes** | Partner | **HIGH** | Networking/security competitor |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | **Yes** | Partner | **MEDIUM** | Endpoint/firewall |
| Check Point | **Yes** | Partner | **HIGH** | Security gateway |
| Forcepoint | **Yes** | Partner | **HIGH** | SWG/DLP competitor |
| Menlo Security | **Yes** | Partner | **HIGH** | Browser isolation competitor |

**Total Direct Conflicts:** 9 vendors (7 HIGH, 2 MEDIUM)
**Conflict Summary:** Extremely broad security vendor portfolio with virtually every major CF competitor represented. Cloudflare is one of 48+ vendors -- relationship exists but is not differentiated.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| WAF | Primary | Managed WAF service for their SMB/enterprise customers -- differentiate from F5 |
| DDoS Protection | Primary | Layer 7 DDoS for web-facing customers |
| Cloudflare Access (ZTNA) | Primary | Position against Zscaler ZTNA in their portfolio |
| Cloudflare Gateway (SWG) | Secondary | Compete with Zscaler/Forcepoint SWG offerings |
| Email Security (Area 1) | Secondary | Complement or compete with existing email security |
| CDN / DNS | Secondary | Performance layer for managed hosting customers |
| Magic WAN | Expansion | Branch connectivity for enterprise customers |

**Recommended Land Deal:** Focus on deepening the existing relationship by driving Cloudflare WAF + DDoS deals where they currently default to F5 or Fortinet. Position as a simpler, more cost-effective alternative for their SMB customers.

**Recommended Expand Path:** After WAF success, push Access (ZTNA) and Gateway as a unified SASE play to compete for wallet share against Zscaler within their own portfolio.

### Entry Strategy

**Recommended Approach:** This is an **existing partner expansion** play, not net-new acquisition. Cloudflare is already in their vendor lineup but likely underperforming vs. 9 competing vendors. Strategy should focus on (1) getting Cloudflare-certified engineers on their team, (2) joint deal registration wins against internal competitors like Zscaler and F5, and (3) leveraging their CSRO-licensed SOC to build managed Cloudflare services. Contact Wendy Lee (Head of Sales) and Jun Choo (Head of Technical Ops) for immediate engagement.

**Priority:** Kurzfristig (1-3 Mo.) -- existing relationship means faster activation

**Outreach Message (English):**

Hi Wendy / Jun,

my name is Isabella, I'm a Partner Manager at Cloudflare.

I noticed Data Connect Technologies already includes Cloudflare in your partner ecosystem -- that's great! I'd love to explore how we can deepen our collaboration. With your ISO 27001:2022 certification, CSRO-licensed SOC, and strong managed services DNA, I see an opportunity for DCT to build differentiated Cloudflare-powered managed WAF and Zero Trust services that stand out in your portfolio. We also have new partner enablement programs and deal registration incentives that could make Cloudflare a more profitable choice for your sales team. Would you and the team be open to a partnership review call?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

## 5PS Profile: Centrics (Centrics Networks Pte Ltd)

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | Centrics Networks Pte Ltd |
| **HQ** | Singapore (Midview City) |
| **Employees** | 11-50 (~29 on LinkedIn) |
| **Revenue** | Not disclosed (estimated sub-$5M) |
| **Website** | https://centricsnetworks.com.sg |
| **Founded** | 2013 |
| **Certifications** | ISO 27001 (in progress/pursuing) |
| **Key Contacts** | James Ng (Director of Services & Deliverables) |
| **Engagement Type** | MSP Partner (small) |
| **Existing CF Relationship** | None found |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 6/10 | Cybersecurity consultancy is registered primary business; threat detection, incident response, security assessments. But team is small and scope limited |
| P2 | Cloud-Native Approach | 5/10 | Cloud migration and infrastructure design offered, but limited evidence of deep cloud-native practice |
| P3 | Managed Services | 6/10 | MSP/MSSP model with ongoing support, patch management, remote monitoring. No evidence of 24/7 SOC |
| P4 | Services-to-License Ratio | 7/10 | Primarily services-led: consultancy, managed services, IT support. Minimal evidence of license resale |
| P5 | Disruptor Mindset | 7/10 | Actively discussing Zero Trust and SASE on LinkedIn; lean company willing to adopt new platforms; growth-oriented MSP |
| +1 | No Competitor Lock-In | 9/10 | No major competing security vendor partnerships found -- essentially a greenfield. Only VMware and Action1 detected |
| | **Overall Score** | **6.5/10** | Weighted: (6*2+5+6*2+7+7+9*3)/10 = 6.8 -> 7.0 |

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | No | -- | NONE | |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | No | -- | NONE | |
| Imperva/Thales | No | -- | NONE | |
| Netskope | No | -- | NONE | |
| Palo Alto (Prisma/SASE) | No | -- | NONE | |
| Fortinet (FortiSASE/Gate/Web) | No | -- | NONE | |
| Cisco (Umbrella/Duo/SASE) | No | -- | NONE | |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | No | -- | NONE | |

**Total Direct Conflicts:** 0 vendors
**Conflict Summary:** Complete greenfield -- no competing security vendors detected. This is the cleanest slate in the entire batch.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| Cloudflare Access (ZTNA) | Primary | They're actively discussing Zero Trust -- natural first product to land |
| Cloudflare Gateway (SWG) | Primary | DNS security and web filtering for their SMB/government customers |
| WAF | Primary | Web application protection for their managed services customers |
| Email Security (Area 1) | Secondary | Email protection for M365 customers |
| CDN / DNS | Secondary | Performance and DNS security -- easy add-on |
| DDoS Protection | Secondary | Layer 7 protection for web-facing customers |
| Browser Isolation | Expansion | High-security customers in government sector |

**Recommended Land Deal:** Lead with Cloudflare Access (ZTNA) + Gateway as a unified Zero Trust package. Their LinkedIn content explicitly promotes Zero Trust -- this is where their head is already at.

**Recommended Expand Path:** After ZTNA/Gateway, layer on WAF + DDoS for their managed services customers, then Browser Isolation for government accounts.

### Entry Strategy

**Recommended Approach:** High-potential greenfield partner despite small size. Zero competing vendors means Cloudflare can become their primary security platform. Approach James Ng (Director of Services & Deliverables) with a focused Zero Trust enablement pitch. Their small size means fast decision-making and high commitment. Offer Cloudflare partner training and certification to build technical capacity.

**Priority:** Kurzfristig (1-3 Mo.) -- greenfield with active Zero Trust interest = fast engagement

**Outreach Message (English):**

Hi James,

my name is Isabella, I'm a Partner Manager at Cloudflare.

I've been following Centrics Networks' thought leadership on Zero Trust and SASE -- your recent posts on cloud-first security strategies really resonate with Cloudflare's vision. I believe there's a strong fit between your cybersecurity consultancy and managed services practice and Cloudflare's Zero Trust platform (Access, Gateway, Browser Isolation). As a growing MSP with government sector clients, you could offer differentiated managed Zero Trust services powered by Cloudflare. I'd love to discuss our partner program and how we can support Centrics' growth. Would you have 20 minutes for an intro call?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

## 5PS Profile: Imperium Solutions (listed as "Imprerium")

> **Note:** No company called "Imprerium" exists in IT/cybersecurity. This profile covers **Imperium Solutions Pte Ltd** (Singapore), which is the most likely intended company based on name similarity and industry fit.

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | Imperium Solutions Pte Ltd |
| **HQ** | Singapore |
| **Employees** | 11-50 (~57 on LinkedIn) |
| **Revenue** | Not disclosed (private) |
| **Website** | https://www.imperium.com.sg |
| **Founded** | ~2004 (20+ years experience stated) |
| **Certifications** | Not confirmed (unverified) |
| **Key Contacts** | Tony Tan (CEO -- published author on AI/consciousness), Chia Kang Yee (Senior Leadership) |
| **Engagement Type** | VAR Partner / SI Partner |
| **Existing CF Relationship** | None found |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 8/10 | Deep cybersecurity portfolio: end-to-end security solutions using AI/ML, threat intel, attack surface reduction, incident response. Dedicated Splunk and CyberArk practices |
| P2 | Cloud-Native Approach | 7/10 | AWS and Azure cloud services, Big Data Analytics, AI/ML solutions, digital transformation focus |
| P3 | Managed Services | 5/10 | Some managed security but primarily a solutions integrator. Not a full 24/7 MSSP model from available evidence |
| P4 | Services-to-License Ratio | 6/10 | Mix of consulting/implementation services and vendor license resale; leans slightly toward services |
| P5 | Disruptor Mindset | 7/10 | CEO publishes on AI futures, company positions as digital transformation leader, partners with innovative vendors (Illumio, Pentera, Seraphic) |
| +1 | No Competitor Lock-In | 6/10 | Netskope is a direct CF competitor (SASE/SSE); Cisco has partial overlap. But no WAF/CDN/DDoS competitors |
| | **Overall Score** | **6.5/10** | Weighted: (8*2+7+5*2+6+7+6*3)/10 = 6.4 -> 6.5 |

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | No | -- | NONE | |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | No | -- | NONE | |
| Imperva/Thales | No | -- | NONE | |
| Netskope | **Yes** | Partner | **HIGH** | Direct SASE/SSE/CASB/ZTNA competitor |
| Palo Alto (Prisma/SASE) | No | -- | NONE | Listed as customer of FirstWave, not of Imperium |
| Fortinet (FortiSASE/Gate/Web) | No | -- | NONE | |
| Cisco (Umbrella/Duo/SASE) | **Yes** | Partner | **MEDIUM** | Networking/security overlap |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | No | -- | NONE | |

**Total Direct Conflicts:** 2 vendors (Netskope = HIGH, Cisco = MEDIUM)
**Conflict Summary:** Moderate conflict. Netskope is the primary concern for SASE/Zero Trust displacement. However, no WAF/CDN/DDoS competitors means strong whitespace for Cloudflare Application Security products.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| WAF | Primary | No current WAF vendor -- clear whitespace for their enterprise/government customers |
| DDoS Protection | Primary | No DDoS vendor in portfolio -- protect government agency clients |
| Bot Management | Primary | Financial services and government portal protection |
| API Shield | Secondary | Their Splunk/big data customers likely run API-heavy environments |
| Cloudflare Access (ZTNA) | Secondary | Compete with Netskope ZTNA -- position as simpler, more integrated alternative |
| CDN / DNS | Secondary | Basic performance layer for customer web properties |
| Email Security (Area 1) | Expansion | Complement Proofpoint (incumbent) or competitive displacement |
| Magic Transit | Expansion | Government agencies with network infrastructure to protect |

**Recommended Land Deal:** Lead with WAF + DDoS Protection for their government and Fortune 1000 customers. This is completely uncontested territory in their portfolio -- no competitor overlap.

**Recommended Expand Path:** After Application Security success, introduce Access (ZTNA) as a competitive play against Netskope for net-new Zero Trust deals.

### Entry Strategy

**Recommended Approach:** Strong prospect with good whitespace in Application Security (WAF, DDoS, Bot). Approach Tony Tan (CEO) or Chia Kang Yee with a proposition around enhancing their cybersecurity portfolio with Application Security capabilities they currently lack. Their government sector clients (Civil Aviation Authority of Singapore) are ideal for Cloudflare's enterprise security suite. Avoid direct Netskope confrontation initially -- lead with complementary products.

**Priority:** Kurzfristig (1-3 Mo.) -- good whitespace, strong security DNA, enterprise customer base

**Outreach Message (English):**

Hi Tony,

my name is Isabella, I'm a Partner Manager at Cloudflare.

Congratulations on Imperium Solutions' 20+ years of cybersecurity leadership in Singapore. I've noticed your impressive portfolio covering endpoint, identity (CyberArk), vulnerability management (Tenable), and SIEM (Splunk) -- but I see an opportunity to strengthen your application security offerings. Cloudflare's WAF, DDoS Protection, and Bot Management could complement your existing stack and give your Fortune 1000 and government clients comprehensive web application security. With no current WAF or DDoS vendor in your portfolio, this would be a differentiated addition. Would you be open to exploring a partnership?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

## 5PS Profile: Evvo Labs

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | Evvo Labs Pte Ltd |
| **HQ** | Singapore (28 Genting Lane, Platinum 28) |
| **Employees** | 51-200 (LinkedIn); 101-250 (Partnerbase) |
| **Revenue** | Not disclosed (private) |
| **Website** | https://www.evvolabs.com |
| **Founded** | 2011 |
| **Certifications** | Not confirmed from public sources (unverified) |
| **Key Contacts** | Rayson Lim (Deputy CEO), Ken-Jin (CTO), Alfred Lim (Director, EVVO IoT BU) |
| **Engagement Type** | MSSP Partner / SI Partner |
| **Existing CF Relationship** | None found |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 7/10 | Strong cybersecurity pillar: advisory, VAPT, managed EDR, 24/7 SOC, OT security. Powers Meyzer X's M-EDR. But also diversified into IoT, AI, digital media |
| P2 | Cloud-Native Approach | 7/10 | AWS Marketplace CPPO, Alibaba Cloud partner, cloud infrastructure services, IaC/DevOps adjacent |
| P3 | Managed Services | 8/10 | Full MSSP: 24/7 SOC monitoring, managed EDR, device management, deployment services; white-labels security for other companies |
| P4 | Services-to-License Ratio | 7/10 | Primarily services-led: advisory, managed security, system integration. White-label MSSP for Meyzer X indicates services DNA |
| P5 | Disruptor Mindset | 8/10 | Highly innovative: LLM development with Orangekloud (Nasdaq), EV charging cybersecurity (C2A), NDR (Gatewatcher), IoT healthcare -- multiple emerging tech bets |
| +1 | No Competitor Lock-In | 6/10 | Imperva is a direct CF competitor (WAF/DDoS). However, no SASE/SSE competitors and vendor ecosystem is relatively lean on CF-overlapping vendors |
| | **Overall Score** | **7.0/10** | Weighted: (7*2+7+8*2+7+8+6*3)/10 = 6.9 -> 7.0 |

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | No | -- | NONE | |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | No | -- | NONE | |
| Imperva/Thales | **Yes** | Channel Partner | **HIGH** | WAF/DDoS/Data Security -- direct CF overlap |
| Netskope | No | -- | NONE | |
| Palo Alto (Prisma/SASE) | No | -- | NONE | |
| Fortinet (FortiSASE/Gate/Web) | No | -- | NONE | |
| Cisco (Umbrella/Duo/SASE) | No | -- | NONE | |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | No | -- | NONE | |

**Total Direct Conflicts:** 1 vendor (Imperva = HIGH)
**Conflict Summary:** Low conflict overall. Imperva is the single direct competitor, primarily in WAF/DDoS. No SASE/Zero Trust competitors at all -- massive whitespace for Cloudflare One.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| WAF | Primary | Displace Imperva as primary WAF vendor -- Cloudflare offers a more integrated platform |
| DDoS Protection | Primary | Complement or replace Imperva DDoS for their managed services customers |
| Cloudflare Access (ZTNA) | Primary | Zero whitespace in their portfolio for ZTNA -- completely uncontested |
| Cloudflare Gateway (SWG) | Primary | No SWG vendor -- natural fit for their MSSP model |
| Email Security (Area 1) | Secondary | Email protection for managed services customers |
| API Shield | Secondary | Protect APIs for their IoT/EV charging customers |
| Spectrum | Secondary | Protect non-HTTP services for their OT security practice |
| Workers / R2 | Expansion | Support their LLM development and cloud application building |
| Magic Transit | Expansion | Network-level protection for larger enterprise customers |

**Recommended Land Deal:** Lead with WAF (Imperva displacement) + Access (ZTNA) as a combined Application Security + Zero Trust package. Their MSSP model means recurring managed services revenue on top.

**Recommended Expand Path:** After initial WAF/ZTNA, expand into full Cloudflare One (Gateway + CASB + DLP + Browser Isolation) to build a comprehensive SASE practice. Their OT security and IoT divisions open the door for Spectrum and API Shield.

### Entry Strategy

**Recommended Approach:** Evvo Labs is the strongest partner prospect in this batch. Their MSSP model, innovative mindset, government sector access (PMO, MINDEF, MAS), and low competitor lock-in make them an ideal Cloudflare partner. Approach Rayson Lim (Deputy CEO) with a proposition around building a Cloudflare-powered MSSP practice. Highlight the Imperva-to-Cloudflare migration path for WAF/DDoS and the greenfield ZTNA/SASE opportunity. Their white-label capability (Meyzer X) shows they can operationalize new vendor platforms quickly.

**Priority:** Sofort -- best prospect in the batch, strong MSSP DNA, minimal conflicts, government access

**Outreach Message (English):**

Hi Rayson,

my name is Isabella, I'm a Partner Manager at Cloudflare.

I've been impressed by Evvo Labs' trajectory -- from cybersecurity and IoT to AI/LLM development, you're building something remarkable in Singapore. I see a compelling partnership opportunity: Cloudflare's platform could power Evvo Labs' next-generation managed security services. Specifically, I'm thinking about (1) enhancing your WAF/DDoS capabilities with Cloudflare's integrated Application Security suite, and (2) building a Zero Trust/SASE managed service using Cloudflare Access and Gateway -- a space where I notice you don't yet have a vendor partner. With your government clients (PMO, MINDEF, MAS) and white-label MSSP experience, Cloudflare could become a significant revenue driver. Would you and Ken-Jin (CTO) be open to exploring this?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

## 5PS Profile: FirstWave Cloud Technology

### Company Overview
| Field | Details |
|-------|---------|
| **Company** | FirstWave Cloud Technology Limited (ASX: FCT) |
| **HQ** | Sydney, New South Wales, Australia |
| **Employees** | ~41 |
| **Revenue** | AUD $8.02M TTM (declining ~20% YoY) |
| **Website** | https://www.firstwave.com |
| **Founded** | 2004 |
| **Certifications** | ISO 9001, ISO 27001 |
| **Key Contacts** | Danny Maher (CEO), Sharon Hunneybell (VP Products), Craig Nelson (VP Sales NA & AU), Omar Vadillo (Head Sales LATAM) |
| **Engagement Type** | Technology Partner / Direct Customer (not traditional channel partner) |
| **Existing CF Relationship** | None found |

### 6-Dimension Scoring

| # | Dimension | Score | Evidence |
|---|-----------|-------|----------|
| P1 | Security Focus | 7/10 | CyberCision cybersecurity PaaS for email, web & firewall security; Cisco-powered threat intelligence; serves telcos/MSPs with managed security |
| P2 | Cloud-Native Approach | 8/10 | Cloud-first: CyberCision is a cloud-delivered PaaS, multi-tenant architecture, AWS Accelerate Program, open-source tools |
| P3 | Managed Services | 7/10 | Platform enables telcos/MSPs to deliver managed security; they are an enabler of managed services rather than direct MSSP |
| P4 | Services-to-License Ratio | 8/10 | Primarily software/SaaS revenue (subscriptions), minimal hardware resale |
| P5 | Disruptor Mindset | 7/10 | Acquired Opmantek to transform business, open-source DNA (NMIS), AI-powered compliance (Open-AudIT 6), innovative PaaS model for telcos |
| +1 | No Competitor Lock-In | 4/10 | Cisco is deeply embedded as core technology powering CyberCision (email security, web security via Talos). This is structural dependency, not just partnership |
| | **Overall Score** | **6.0/10** | Weighted: (7*2+8+7*2+8+7+4*3)/10 = 6.2 -> 6.0 |

**Note:** FirstWave is a **technology vendor/platform company**, not a traditional channel partner/reseller. Engagement model should be technology integration or OEM, not VAR/MSSP partnership.

### Competitor Vendor Map

| Vendor | Found? | Partner Tier | Conflict Level | Notes |
|--------|--------|-------------|---------------|-------|
| Zscaler | No | -- | NONE | |
| Akamai | No | -- | NONE | |
| Fastly | No | -- | NONE | |
| F5 | No | -- | NONE | |
| Imperva/Thales | No | -- | NONE | |
| Netskope | No | -- | NONE | |
| Palo Alto (Prisma/SASE) | No | -- | NONE | Listed as a customer, not as a technology partner |
| Fortinet (FortiSASE/Gate/Web) | No | -- | NONE | |
| Cisco (Umbrella/Duo/SASE) | **Yes** | **Core Technology** | **HIGH** | CyberCision built on Cisco email security + Talos threat intel + AMP -- deep structural dependency |
| Barracuda | No | -- | NONE | |
| Cato Networks | No | -- | NONE | |
| Versa Networks | No | -- | NONE | |
| Sophos (ZTNA/XGS) | No | -- | NONE | |

**Total Direct Conflicts:** 1 vendor (Cisco = HIGH, but it's a structural dependency, not just a partnership)
**Conflict Summary:** Single but deep Cisco dependency. CyberCision's email and web security engines rely on Cisco technology. Replacing Cisco would require re-architecting the core product -- significant barrier.

### Cloudflare Product Recommendations

| Product | Fit Level | Use Case |
|---------|-----------|----------|
| Email Security (Area 1) | Primary | Replace Cisco email security engine in CyberCision with Cloudflare Area 1 -- OEM/technology integration play |
| Gateway (SWG) | Primary | Replace Cisco web security/Talos with Cloudflare Gateway for CyberCision's web security module |
| WAF | Secondary | Add WAF to CyberCision platform -- currently not offered |
| DDoS Protection | Secondary | Add DDoS to CyberCision for telco customers |
| CDN / DNS | Secondary | Performance layer for their network management customers |
| Magic Transit | Expansion | Network protection for telco customers (Telstra, Telmex, Telefonica) |
| Workers | Expansion | Edge compute for their network management platform |

**Recommended Land Deal:** Position Cloudflare as an alternative technology engine for CyberCision -- specifically Email Security (Area 1) and Gateway to replace/augment Cisco components. This is a technology integration/OEM conversation, not a reseller play.

**Recommended Expand Path:** If technology integration succeeds, every CyberCision telco customer (Telstra, Telmex, NTT, Singtel, Telefonica) automatically becomes a Cloudflare-powered endpoint -- massive scale potential.

### Entry Strategy

**Recommended Approach:** This is NOT a traditional channel partner play. FirstWave is a publicly traded technology vendor with a platform (CyberCision) that serves telcos globally. The opportunity is a **technology integration / OEM partnership** where Cloudflare engines replace Cisco components within CyberCision. This would give Cloudflare access to FirstWave's telco customer base (Telstra, Telmex, Telefonica, NTT, Singtel) at platform level. However, financial instability (AUD $10.6M market cap, loss-making, declining revenue) is a significant risk. Contact Danny Maher (CEO) or Sharon Hunneybell (VP Products) with a technology partnership proposition.

**Priority:** Mittelfristig (3-6 Mo.) -- interesting technology play but financial risk requires due diligence

**Outreach Message (English):**

Hi Danny,

my name is Isabella, I'm a Partner Manager at Cloudflare.

I've been tracking FirstWave Cloud Technology's CyberCision platform and your impressive telco customer roster -- Telstra, Telmex, Telefonica, NTT, Singtel. I'd like to explore a technology partnership: Cloudflare's email security, web gateway, and application security capabilities could potentially integrate into CyberCision as alternative or additional security engines, giving your telco partners more choice and expanding the platform's capabilities. With your multi-tenant, cloud-delivered architecture, the technical fit seems strong. Would you and Sharon be open to an exploratory conversation about a technology integration partnership?

Best regards,
Isabella
Partner Manager -- Cloudflare

---

# Comparative Ranking

## Overall Rankings

| Rang | Firma | Overall | P1 | P2 | P3 | P4 | P5 | +1 | Typ | # Conflicts | Priority |
|------|-------|---------|----|----|----|----|----|-----|-----|-------------|----------|
| 1 | **Evvo Labs** | **7.0/10** | 7 | 7 | 8 | 7 | 8 | 6 | MSSP/SI Partner | 1 | **Sofort** |
| 2 | **Centrics Networks** | **7.0/10** | 6 | 5 | 6 | 7 | 7 | 9 | MSP Partner | 0 | **Kurzfristig** |
| 3 | **Imperium Solutions** | **6.5/10** | 8 | 7 | 5 | 6 | 7 | 6 | VAR/SI Partner | 2 | **Kurzfristig** |
| 4 | **FirstWave Cloud** | **6.0/10** | 7 | 8 | 7 | 8 | 7 | 4 | Tech Partner / OEM | 1 (structural) | **Mittelfristig** |
| 5 | **Data Connect Tech** | **5.5/10** | 8 | 7 | 9 | 7 | 6 | 3 | Existing CF Partner | 9 | **Kurzfristig** |
| 6 | **NTC Integration** | **4.5/10** | 6 | 6 | 7 | 5 | 4 | 3 | VAR/MSP Partner | 5 | **Langfristig** |

## Strategic Prioritization

### Sofort:
- **Evvo Labs** -- Best overall prospect. Strong MSSP with 24/7 SOC, innovative mindset (AI/LLM, IoT, OT security), Singapore government access (PMO, MINDEF, MAS), only 1 competing vendor (Imperva), and proven white-label capability. Cloudflare can become their primary security platform for WAF, Zero Trust, and SASE.

### Kurzfristig (1-3 Mo.):
- **Data Connect Technologies** -- Already a Cloudflare partner (logo on website). Focus on deepening the relationship: get their team Cloudflare-certified, win deal registrations against internal competitors (Zscaler, F5), and build managed Cloudflare services in their CSRO-licensed SOC.
- **Centrics Networks** -- Greenfield with zero competing vendors. Small but growing MSP actively interested in Zero Trust/SASE. Fast decision-making, high potential for Cloudflare to become their primary security platform.
- **Imperium Solutions** -- Strong cybersecurity DNA with clear whitespace in Application Security (WAF, DDoS, Bot). Government and Fortune 1000 customers. Netskope is the main competitor to watch.

### Mittelfristig (3-6 Mo.):
- **FirstWave Cloud Technology** -- Interesting technology integration / OEM play through CyberCision platform. Access to global telco customers (Telstra, Telmex, Telefonica, NTT). However, micro-cap financial profile, deep Cisco dependency, and declining revenue require careful due diligence.

### Langfristig (6+ Mo.):
- **NTC Integration** -- Heavy competitor lock-in (5 competing vendors including Palo Alto, Fortinet, Cisco, Check Point, Sophos). Slow-build engagement focused on complementary products (email security, DNS) rather than displacement.

---

## Important Geographic Note

**All 6 companies are headquartered in Asia-Pacific (5 in Singapore, 1 in Australia)** -- none are in the DACH region. If these were intended as DACH partner prospects, the company names may need to be verified against companies with similar names operating in Germany, Austria, or Switzerland.

---

*Disclaimer: Assessments are based on publicly available information and AI analysis. Vendor relationships, company details, and deal sizing should be verified before outreach. "Imprerium" was profiled as Imperium Solutions Pte Ltd based on closest match -- please confirm intended company.*

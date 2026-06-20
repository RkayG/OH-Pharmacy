export default function Home() {
  const htmlContent = `
<div style="font-family: system-ui, -apple-system, sans-serif; width: 100%; min-height: 100vh; background: white;">

<!-- NAV -->
<div style="background: #0D2B45; padding: 0 1.25rem; display: flex; align-items: center; justify-content: space-between; height: 60px; position: sticky; top: 0; z-index: 50;">
  <span style="font-family: Georgia, serif; color: white; font-size: 1.2rem;">OH <span style="color: #E8A020;">Pharma</span></span>
  <div style="display: flex; gap: 1.5rem;">
    <a href="#hours" style="color: rgba(255,255,255,0.8); font-size: 0.85rem; text-decoration: none; font-weight: 500;">Hours</a>
    <a href="#infrastructure" style="color: rgba(255,255,255,0.8); font-size: 0.85rem; text-decoration: none; font-weight: 500;">Services</a>
    <a href="#infrastructure" style="color: rgba(255,255,255,0.8); font-size: 0.85rem; text-decoration: none; font-weight: 500;">Consultation Rooms</a>
    <a href="#survey" style="color: rgba(255,255,255,0.8); font-size: 0.85rem; text-decoration: none; font-weight: 500;">Survey</a>
  </div>
</div>

<!-- HERO -->
<div style="background: #0D2B45; padding: 4rem 2rem;">
  <div style="max-width: 1000px; margin: 0 auto;">
    <div style="display: inline-flex; align-items: center; gap: 6px; background: rgba(14,124,123,0.2); border: 1px solid rgba(14,124,123,0.45); border-radius: 20px; padding: 4px 12px; font-size: 0.8rem; color: #5ECFCE; font-weight: 500; margin-bottom: 1.5rem;">
      <i class="ti ti-building-hospital" aria-hidden="true"></i> NHS Pharmacy Application · CAS-402078-C9T6W4
    </div>
    <h1 style="font-family: Georgia, serif; font-size: 2.5rem; line-height: 1.2; font-weight: 400; color: white; margin: 0 0 1.5rem;">
      Pharmacy care <em style="color: #0E7C7B;">when you need it</em> — evenings, weekends and Bank Holidays
    </h1>
    <p style="color: rgba(255,255,255,0.68); font-size: 1.1rem; line-height: 1.7; max-width: 600px; margin: 0 0 2rem; font-weight: 400;">
      OH Pharma is applying to open a full NHS community pharmacy at Unit 39, Chatham Dockside. No pharmacy currently exists at this location — and no pharmacy in Chatham is open on Sundays.
    </p>
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <a href="#survey" style="background: #E8A020; color: #0D2B45; padding: 0.75rem 1.75rem; border-radius: 4px; font-weight: 600; font-size: 1rem; cursor: pointer; text-decoration: none; display: inline-block;">Share Your View</a>
      <a href="#infrastructure" style="background: transparent; color: white; padding: 0.75rem 1.75rem; border-radius: 4px; border: 1px solid rgba(255,255,255,0.3); font-size: 1rem; font-weight: 500; cursor: pointer; text-decoration: none; display: inline-block;">Why This Matters</a>
    </div>
  </div>
</div>

<!-- STATS -->
<div style="background: #0E7C7B; padding: 2rem;">
  <div style="max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem;">
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">74</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Hours per week</div>
    </div>
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">0</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Sunday pharmacies</div>
    </div>
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">1.8m</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Annual visitors</div>
    </div>
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">5</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Consultation rooms</div>
    </div>
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">12k</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Nearby students</div>
    </div>
    <div style="text-align: center; color: white;">
      <div style="font-family: Georgia, serif; font-size: 3rem; line-height: 1;">300k</div>
      <div style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: rgba(255,255,255,0.8); margin-top: 8px;">Drive-time catchment</div>
    </div>
  </div>
</div>

<!-- HOURS -->
<div id="hours" style="padding: 4rem 2rem; background: #f9f9f9;">
  <div style="max-width: 1000px; margin: 0 auto;">
    <p style="font-size: 0.8rem; letter-spacing: 0.14em; text-transform: uppercase; color: #0E7C7B; margin: 0 0 0.5rem; font-weight: 600;">When we will be open</p>
    <h2 style="font-size: 1.75rem; font-weight: 600; color: #333; margin: 0 0 1rem;">Open every day — including Sundays and Bank Holidays</h2>
    <p style="font-size: 1.1rem; color: #666; line-height: 1.65; margin: 0 0 2rem;">72% of our opening hours fall when no other Chatham pharmacy is open.</p>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
      <div style="background: white; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="background: #0D2B45; color: white; padding: 1rem 1.5rem; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;">OH Pharma — proposed</div>
        <div style="padding: 1.5rem;">
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Mon – Fri</span><span style="color: #0E7C7B; font-weight: 600; font-family: monospace;">09:00 – 20:00</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Saturday</span><span style="color: #0E7C7B; font-weight: 600; font-family: monospace;">09:00 – 20:00</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Sunday</span><span style="color: #0E7C7B; font-weight: 600; font-family: monospace;">10:00 – 18:00</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Bank Holidays</span><span style="color: #0E7C7B; font-weight: 600; font-family: monospace;">10:00 – 18:00</span>
          </div>
        </div>
      </div>

      <div style="background: white; border: 1px solid #eaeaea; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
        <div style="background: #3D4550; color: white; padding: 1rem 1.5rem; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase;">Existing Chatham</div>
        <div style="padding: 1.5rem;">
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Mon – Fri</span><span style="color: #666; font-family: monospace;">Until 18:30</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Saturday</span><span style="color: #999; font-family: monospace;">Closed (nearest)</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid #eaeaea; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Sunday</span><span style="color: #999; font-family: monospace;">Closed — all 5</span>
          </div>
          <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; font-size: 1rem;">
            <span style="color: #666; font-weight: 500;">Bank Holidays</span><span style="color: #999; font-family: monospace;">Very limited</span>
          </div>
        </div>
      </div>
    </div>

    <div style="background: #FEF5E4; border-left: 4px solid #E8A020; border-radius: 0 6px 6px 0; padding: 1.5rem; margin-top: 2rem; font-size: 1rem; color: #666; line-height: 1.65; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
      <strong style="color: #0D2B45;">Bank Holiday cover:</strong> Nearest pharmacy open 2 hours on Good Friday, closed Easter Monday — directing patients to a pharmacy in Strood, 3.8 miles on foot. OH Pharma open 10:00–18:00 all Bank Holidays.
    </div>
  </div>
</div>

<!-- CONSULTATION ROOMS -->
<div id="infrastructure" style="padding: 4rem 2rem; background: white;">
  <div style="max-width: 1000px; margin: 0 auto;">
    <p style="font-size: 0.8rem; letter-spacing: 0.14em; text-transform: uppercase; color: #0E7C7B; margin: 0 0 0.5rem; font-weight: 600;">Clinical infrastructure</p>
    <h2 style="font-size: 1.75rem; font-weight: 600; color: #333; margin: 0 0 2rem;">Five consultation rooms and an independent prescriber on site</h2>

    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
      <!-- SVG floor plan -->
      <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-radius: 8px; padding: 2rem;">
        <p style="font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #666; margin: 0 0 1.5rem;">Floor plan — Unit 39</p>
        <svg viewBox="0 0 260 190" xmlns="http://www.w3.org/2000/svg" style="width:100%; height: auto;">
          <rect x="5" y="5" width="250" height="180" fill="none" stroke="#0D2B45" stroke-width="2" rx="2"/>
          <rect x="75" y="120" width="115" height="58" fill="#E6F4F4" stroke="#0E7C7B" stroke-width="1.5" rx="2"/>
          <text x="132" y="145" text-anchor="middle" fill="#085041" font-size="8" font-weight="500">DISPENSARY</text>
          <text x="132" y="157" text-anchor="middle" fill="#085041" font-size="7">33.9 m²</text>
          <rect x="190" y="5" width="65" height="28" fill="#FEF5E4" stroke="#E8A020" stroke-width="1" rx="1"/>
          <text x="222" y="17" text-anchor="middle" fill="#854F0B" font-size="6.5" font-weight="500">RX COLLECTION</text>
          <text x="222" y="27" text-anchor="middle" fill="#854F0B" font-size="6">1.8 m²</text>
          <rect x="5" y="5" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="38" y="20" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">CONSULT 1</text>
          <text x="38" y="31" text-anchor="middle" fill="#0C447C" font-size="6">2.9 m²</text>
          <rect x="5" y="43" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="38" y="58" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">COSMETIC</text>
          <text x="38" y="69" text-anchor="middle" fill="#0C447C" font-size="6">2.5 m²</text>
          <rect x="5" y="81" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="38" y="96" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">CONSULT 2</text>
          <text x="38" y="107" text-anchor="middle" fill="#0C447C" font-size="6">2.4 m²</text>
          <rect x="5" y="119" width="66" height="34" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="38" y="134" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">CONSULT 3</text>
          <text x="38" y="145" text-anchor="middle" fill="#0C447C" font-size="6">2.3 m²</text>
          <rect x="190" y="37" width="65" height="40" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="222" y="54" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">CONSULT 4</text>
          <text x="222" y="65" text-anchor="middle" fill="#0C447C" font-size="6">3.5 m²</text>
          <rect x="190" y="81" width="65" height="40" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.75" rx="1"/>
          <text x="222" y="98" text-anchor="middle" fill="#0C447C" font-size="6.5" font-weight="500">CONSULT 5</text>
          <text x="222" y="109" text-anchor="middle" fill="#0C447C" font-size="6">5.6 m²</text>
          <rect x="8" y="168" width="8" height="6" fill="#E8F4FD" stroke="#0D2B45" stroke-width="0.5"/>
          <text x="20" y="174" fill="#3D4550" font-size="6">Consultation</text>
          <rect x="85" y="168" width="8" height="6" fill="#E6F4F4" stroke="#0E7C7B" stroke-width="0.5"/>
          <text x="97" y="174" fill="#3D4550" font-size="6">Dispensary</text>
          <rect x="158" y="168" width="8" height="6" fill="#FEF5E4" stroke="#E8A020" stroke-width="0.5"/>
          <text x="170" y="174" fill="#3D4550" font-size="6">Rx collection</text>
        </svg>
      </div>

      <!-- Room list -->
      <div style="display: flex; flex-direction: column; gap: 0.75rem;">
        <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-left: 4px solid #0D2B45; border-radius: 0 6px 6px 0; padding: 1rem 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 1rem; font-weight: 600; color: #333;">Consolation Room</span>
            <span style="font-size: 0.9rem; color: #0E7C7B; font-family: monospace; font-weight: 600;">2.9 m²</span>
          </div>
          <span style="font-size: 0.9rem; color: #666;">Private clinical consultations</span>
        </div>
        <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-left: 4px solid #0D2B45; border-radius: 0 6px 6px 0; padding: 1rem 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 1rem; font-weight: 600; color: #333;">Cosmetic / Treatment Room</span>
            <span style="font-size: 0.9rem; color: #0E7C7B; font-family: monospace; font-weight: 600;">2.5 m²</span>
          </div>
          <span style="font-size: 0.9rem; color: #666;">Minor procedures and cosmetic services</span>
        </div>
        <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-left: 4px solid #0D2B45; border-radius: 0 6px 6px 0; padding: 1rem 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 1rem; font-weight: 600; color: #333;">Consultation Rooms 2 & 3</span>
            <span style="font-size: 0.9rem; color: #0E7C7B; font-family: monospace; font-weight: 600;">2.3 – 2.4 m²</span>
          </div>
          <span style="font-size: 0.9rem; color: #666;">NMS, medication reviews, Pharmacy First</span>
        </div>
        <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-left: 4px solid #0E7C7B; border-radius: 0 6px 6px 0; padding: 1rem 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 1rem; font-weight: 600; color: #333;">Consultation Room 4</span>
            <span style="font-size: 0.9rem; color: #0E7C7B; font-family: monospace; font-weight: 600;">3.5 m²</span>
          </div>
          <span style="font-size: 0.9rem; color: #666;">Independent prescriber consultations</span>
        </div>
        <div style="background: #f9f9f9; border: 1px solid #eaeaea; border-left: 4px solid #0E7C7B; border-radius: 0 6px 6px 0; padding: 1rem 1.25rem;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <span style="font-size: 1rem; font-weight: 600; color: #333;">Consultation Room 5</span>
            <span style="font-size: 0.9rem; color: #0E7C7B; font-family: monospace; font-weight: 600;">5.6 m²</span>
          </div>
          <span style="font-size: 0.9rem; color: #666;">Complex clinical assessments</span>
        </div>
      </div>
    </div>

    <!-- Prescriber highlight -->
    <div style="background: #0D2B45; border-radius: 8px; padding: 2rem 2.5rem;">
      <p style="font-size: 0.85rem; letter-spacing: 0.14em; text-transform: uppercase; color: #E8A020; margin: 0 0 0.75rem; font-weight: 600;">Access to a prescribing practitioner</p>
      <h3 style="font-family: Georgia, serif; font-size: 1.5rem; font-weight: 400; color: white; margin: 0 0 1rem;">An independent prescribing doctor is employed as Clinical Lead from day one</h3>
      <p style="font-size: 1.05rem; color: rgba(255,255,255,0.8); line-height: 1.65; margin: 0 0 2rem; max-width: 800px;">The Superintendent Pharmacist holds an Independent Prescriber accreditation. An employed prescribing doctor serves as Clinical Lead — ensuring a prescribing clinician is always available regardless of which clinician is on duty.</p>
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem;">
        <div style="background: rgba(255,255,255,0.07); border-radius: 8px; padding: 1.5rem;">
          <div style="font-size: 1.1rem; font-weight: 600; color: white; margin-bottom: 0.5rem;">Clinical Lead</div>
          <div style="font-size: 0.95rem; color: rgba(255,255,255,0.7); line-height: 1.5;">Employed prescribing doctor on site</div>
        </div>
        <div style="background: rgba(255,255,255,0.07); border-radius: 8px; padding: 1.5rem;">
          <div style="font-size: 1.1rem; font-weight: 600; color: white; margin-bottom: 0.5rem;">Prescribe on the spot</div>
          <div style="font-size: 0.95rem; color: rgba(255,255,255,0.7); line-height: 1.5;">No A&amp;E visit needed for suitable conditions</div>
        </div>
        <div style="background: rgba(255,255,255,0.07); border-radius: 8px; padding: 1.5rem;">
          <div style="font-size: 1.1rem; font-weight: 600; color: white; margin-bottom: 0.5rem;">Reduces urgent care pressure</div>
          <div style="font-size: 0.95rem; color: rgba(255,255,255,0.7); line-height: 1.5;">Minor conditions managed in the community</div>
        </div>
      </div>
    </div>
  </div>
</div>

<!-- SURVEY PREVIEW -->
<div id="survey" style="background: #0D2B45; padding: 4rem 2rem;">
  <div style="max-width: 680px; margin: 0 auto;">
    <p style="font-size: 0.85rem; letter-spacing: 0.14em; text-transform: uppercase; color: #E8A020; margin: 0 0 1rem; font-weight: 600; text-align: center;">Your voice matters</p>
    <h2 style="font-family: Georgia, serif; font-size: 2rem; font-weight: 400; color: white; text-align: center; margin: 0 0 1rem;">Tell us about your experience accessing pharmacy services</h2>
    <p style="font-size: 1.1rem; color: rgba(255,255,255,0.75); text-align: center; line-height: 1.65; margin: 0 0 2.5rem;">All responses are confidential and help support this NHS pharmacy application.</p>
    <form style="background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 2rem;">
      <div style="margin-bottom: 1.5rem;">
        <label style="display: block; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 0.5rem;">Your postcode (optional)</label>
        <input type="text" placeholder="e.g. ME4 3ED" style="width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); border-radius: 4px; color: white; font-size: 1rem;"/>
      </div>
      <div style="margin-bottom: 1.5rem;">
        <label style="display: block; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 0.5rem;">How do you get to a pharmacy?</label>
        <select style="width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); border-radius: 4px; color: white; font-size: 1rem;">
          <option style="color: #0D2B45;">Select an option</option>
          <option style="color: #0D2B45;">I drive</option>
          <option style="color: #0D2B45;">I take public transport</option>
          <option style="color: #0D2B45;">I find it very difficult</option>
        </select>
      </div>
      <div style="margin-bottom: 1.5rem;">
        <label style="display: block; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 0.5rem;">Would a pharmacy at Dockside benefit you?</label>
        <select style="width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); border-radius: 4px; color: white; font-size: 1rem;">
          <option style="color: #0D2B45;">Select an option</option>
          <option style="color: #0D2B45;">Yes — significantly</option>
          <option style="color: #0D2B45;">Yes — it would be convenient</option>
          <option style="color: #0D2B45;">Possibly</option>
        </select>
      </div>
      <div style="margin-bottom: 2rem;">
        <label style="display: block; font-size: 0.85rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-bottom: 0.5rem;">Share your experience (optional)</label>
        <textarea rows="4" placeholder="Tell us about any difficulties accessing pharmacy services in Chatham..." style="width: 100%; padding: 0.8rem 1rem; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.18); border-radius: 4px; color: white; font-size: 1rem; resize: vertical;"></textarea>
      </div>
      <button style="width: 100%; background: #E8A020; color: #0D2B45; padding: 1rem; border: none; border-radius: 4px; font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: background 0.2s;">Submit your response</button>
      <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4); text-align: center; margin-top: 1rem;">Confidential. Your details will not be shared with third parties.</p>
    </form>
  </div>
</div>

</div>
  `;

  return (
    <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
  );
}

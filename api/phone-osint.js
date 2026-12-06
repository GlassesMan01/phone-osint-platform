const axios = require('axios');

async function safeRequest(tool, fn) {
  try {
    const data = await fn();
    return { tool, status: 'success', data };
  } catch (err) {
    const raw = err.response?.data?.message || err.response?.data?.error || err.response?.data || err.message;
    const msg = typeof raw === 'object' ? JSON.stringify(raw) : String(raw);
    return { tool, status: 'error', data: null, error: `Status ${err.response?.status || 'unknown'}: ${msg}`.substring(0, 200) };
  }
}

// 1. Numverify - Phone validation, carrier, line type
async function queryNumverify(phone) {
  const key = process.env.NUMVERIFY_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'Numverify', status: 'no_key', data: null };
  return safeRequest('Numverify', async () => {
    const res = await axios.get(`http://apilayer.net/api/validate?access_key=${key}&number=${phone}&format=1`, { timeout: 15000 });
    const d = res.data || {};
    return {
      valid: d.valid ?? 'N/A', number: d.number || phone, local_format: d.local_format || 'N/A',
      international_format: d.international_format || 'N/A', country: d.country_name || 'N/A',
      country_code: d.country_code || 'N/A', location: d.location || 'N/A',
      carrier: d.carrier || 'N/A', line_type: d.line_type || 'N/A'
    };
  });
}

// 2. Abstract API - Phone validation
async function queryAbstractAPI(phone) {
  const key = process.env.ABSTRACT_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'Abstract API', status: 'no_key', data: null };
  return safeRequest('Abstract API', async () => {
    const res = await axios.get(`https://phonevalidation.abstractapi.com/v1/?api_key=${key}&phone=${phone}`, { timeout: 15000 });
    const d = res.data || {};
    return {
      phone: d.phone || phone, valid: d.valid ?? 'N/A', type: d.type || 'N/A',
      country: d.country?.name || 'N/A', country_code: d.country?.code || 'N/A',
      location: d.location || 'N/A', carrier: d.carrier || 'N/A',
      format_international: d.format?.international || 'N/A',
      format_local: d.format?.local || 'N/A'
    };
  });
}

// 3. Veriphone - Phone verification
async function queryVeriphone(phone) {
  const key = process.env.VERIPHONE_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'Veriphone', status: 'no_key', data: null };
  return safeRequest('Veriphone', async () => {
    const res = await axios.get(`https://api.veriphone.io/v2/verify?phone=${phone}&key=${key}`, { timeout: 15000 });
    const d = res.data || {};
    return {
      phone: d.phone || phone, phone_type: d.phone_type || 'N/A',
      country: d.country || 'N/A', country_code: d.country_code || 'N/A',
      carrier: d.carrier || 'N/A', status: d.status || 'N/A',
      international_number: d.international_number || 'N/A',
      local_number: d.local_number || 'N/A'
    };
  });
}

// 4. IPQualityScore - Phone fraud/risk scoring
async function queryIPQS(phone) {
  const key = process.env.IPQS_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'IPQualityScore', status: 'no_key', data: null };
  return safeRequest('IPQualityScore', async () => {
    const res = await axios.get(`https://ipqualityscore.com/api/json/phone/${key}/${phone}`, { timeout: 15000 });
    const d = res.data || {};
    return {
      valid: d.valid ?? 'N/A', fraud_score: d.fraud_score ?? 'N/A',
      carrier: d.carrier || 'N/A', line_type: d.line_type || 'N/A',
      country: d.country || 'N/A', city: d.city || 'N/A',
      zip_code: d.zip_code || 'N/A', active: d.active ?? 'N/A',
      spammer: d.spammer ?? 'N/A', risky: d.risky ?? 'N/A',
      prepaid: d.prepaid ?? 'N/A', name: d.name || 'N/A',
      do_not_call: d.do_not_call ?? 'N/A'
    };
  });
}

// 5. Numlookup - Free phone lookup
async function queryNumlookup(phone) {
  const key = process.env.NUMLOOKUP_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'NumLookup', status: 'no_key', data: null };
  return safeRequest('NumLookup', async () => {
    const res = await axios.get(`https://api.numlookupapi.com/v1/validate/${phone}?apikey=${key}`, { timeout: 15000 });
    const d = res.data || {};
    return {
      valid: d.valid ?? 'N/A', number: d.number || phone,
      local_format: d.local_format || 'N/A', international_format: d.international_format || 'N/A',
      country: d.country_name || 'N/A', country_code: d.country_code || 'N/A',
      carrier: d.carrier || 'N/A', line_type: d.line_type || 'N/A',
      location: d.location || 'N/A'
    };
  });
}

// 6. APILayer Number Verification - Phone number check
async function queryAPILayer(phone) {
  const key = process.env.APILAYER_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'APILayer', status: 'no_key', data: null };
  return safeRequest('APILayer', async () => {
    const res = await axios.get(`https://api.apilayer.com/number_verification/validate?number=${phone}`, {
      headers: { apikey: key }, timeout: 15000
    });
    const d = res.data || {};
    return {
      valid: d.valid ?? 'N/A', number: d.number || phone,
      local_format: d.local_format || 'N/A', international_format: d.international_format || 'N/A',
      country: d.country_name || 'N/A', country_code: d.country_code || 'N/A',
      carrier: d.carrier || 'N/A', line_type: d.line_type || 'N/A',
      location: d.location || 'N/A'
    };
  });
}

// 7. Google Custom Search - Search for phone number on web
async function queryGoogleCSE(phone) {
  const key = process.env.GOOGLE_CSE_API_KEY;
  const cx = process.env.GOOGLE_CSE_CX;
  if (!key || key === 'your_key_here' || !cx || cx === 'your_cx_here') return { tool: 'Google Search', status: 'no_key', data: null };
  return safeRequest('Google Search', async () => {
    const res = await axios.get(`https://www.googleapis.com/customsearch/v1?key=${key}&cx=${cx}&q="${phone}"`, { timeout: 15000 });
    const items = res.data.items || [];
    const results = items.slice(0, 5).map(i => ({
      title: i.title, link: i.link, snippet: i.snippet
    }));
    return {
      total_results: res.data.searchInformation?.totalResults || '0',
      top_results: results.length > 0 ? results : 'No results found',
      search_time: res.data.searchInformation?.searchTime || 'N/A'
    };
  });
}

// 8. HaveIBeenPwned-style breach check (using LeakCheck)
async function queryLeakCheck(phone) {
  const key = process.env.LEAKCHECK_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'LeakCheck', status: 'no_key', data: null };
  return safeRequest('LeakCheck', async () => {
    const res = await axios.get(`https://leakcheck.io/api/public?check=${phone}`, {
      headers: { 'X-API-Key': key }, timeout: 15000
    });
    const d = res.data || {};
    return {
      found: d.found ?? false,
      sources_count: d.sources?.length || 0,
      sources: (d.sources || []).map(s => s.name || 'Unknown').join(', ') || 'None'
    };
  });
}

// 9. VirusTotal - Search phone number in comments/URLs
async function queryVirusTotal(phone) {
  const key = process.env.VIRUSTOTAL_API_KEY;
  if (!key || key === 'your_key_here') return { tool: 'VirusTotal', status: 'no_key', data: null };
  return safeRequest('VirusTotal', async () => {
    const res = await axios.get(`https://www.virustotal.com/api/v3/search?query="${phone}"`, {
      headers: { 'x-apikey': key }, timeout: 15000
    });
    const items = res.data?.data || [];
    return {
      matches_found: items.length,
      results: items.length > 0
        ? items.slice(0, 3).map(i => ({ type: i.type, id: i.id }))
        : 'Phone number not found in VirusTotal database'
    };
  });
}

// 10. AbuseIPDB - Check if phone-related IPs reported
async function queryAbuseIPDB(phone) {
  return { tool: 'AbuseIPDB', status: 'info', data: {
    note: 'AbuseIPDB tracks IP addresses, not phone numbers directly',
    recommendation: 'Use with IP addresses associated with the phone number\'s network activity'
  }};
}

// 11. Whitepages-style lookup (using local format analysis)
async function queryPhoneFormat(phone) {
  return safeRequest('Phone Format', async () => {
    const cleaned = phone.replace(/[^0-9+]/g, '');
    let country = 'Unknown', prefix = 'Unknown', carrier_hint = 'Unknown';

    if (cleaned.startsWith('+92') || cleaned.startsWith('92') || cleaned.startsWith('03')) {
      country = 'Pakistan';
      let local = cleaned;
      if (cleaned.startsWith('+92')) local = '0' + cleaned.substring(3);
      else if (cleaned.startsWith('92')) local = '0' + cleaned.substring(2);

      prefix = local.substring(0, 4);
      const pkCarriers = {
        '0300': 'Jazz', '0301': 'Jazz', '0302': 'Jazz', '0303': 'Jazz', '0304': 'Jazz',
        '0305': 'Jazz', '0306': 'Jazz', '0307': 'Jazz', '0308': 'Jazz', '0309': 'Jazz',
        '0310': 'Zong', '0311': 'Zong', '0312': 'Zong', '0313': 'Zong', '0314': 'Zong',
        '0315': 'Zong', '0316': 'Zong', '0317': 'Zong', '0318': 'Zong',
        '0320': 'Jazz (Warid)', '0321': 'Jazz (Warid)', '0322': 'Jazz (Warid)',
        '0323': 'Jazz (Warid)', '0324': 'Jazz (Warid)', '0325': 'Jazz (Warid)',
        '0326': 'Jazz (Warid)', '0327': 'Jazz (Warid)', '0328': 'Jazz (Warid)', '0329': 'Jazz (Warid)',
        '0330': 'Ufone', '0331': 'Ufone', '0332': 'Ufone', '0333': 'Ufone',
        '0334': 'Ufone', '0335': 'Ufone', '0336': 'Ufone', '0337': 'Ufone',
        '0340': 'Telenor', '0341': 'Telenor', '0342': 'Telenor', '0343': 'Telenor',
        '0344': 'Telenor', '0345': 'Telenor', '0346': 'Telenor', '0347': 'Telenor',
        '0348': 'Telenor', '0349': 'Telenor',
        '0350': 'SCO', '0355': 'SCOM',
        '0360': 'Jazz', '0361': 'Jazz'
      };
      carrier_hint = pkCarriers[prefix] || 'Unknown Pakistani Carrier';
    } else if (cleaned.startsWith('+1') || cleaned.startsWith('1')) {
      country = 'United States / Canada';
    } else if (cleaned.startsWith('+44')) {
      country = 'United Kingdom';
    } else if (cleaned.startsWith('+91')) {
      country = 'India';
    } else if (cleaned.startsWith('+971')) {
      country = 'UAE';
    } else if (cleaned.startsWith('+966')) {
      country = 'Saudi Arabia';
    }

    return {
      original_input: phone, cleaned_number: cleaned, country_detected: country,
      prefix: prefix, carrier_hint: carrier_hint,
      digit_count: cleaned.replace('+', '').length,
      format_valid: cleaned.replace('+', '').length >= 10 && cleaned.replace('+', '').length <= 15
    };
  });
}

// 12. Truecaller Insight (informational)
async function queryTruecallerInfo(phone) {
  return { tool: 'Truecaller', status: 'info', data: {
    note: 'Truecaller requires mobile app for lookup',
    recommendation: 'Install Truecaller app and search this number for caller ID, name, and photo',
    app_link: 'https://www.truecaller.com',
    expected_data: 'Owner name, profile photo, spam score, carrier'
  }};
}

// 13. WhatsApp Check (informational)
async function queryWhatsAppInfo(phone) {
  return { tool: 'WhatsApp Check', status: 'info', data: {
    note: 'Save number to contacts and check WhatsApp manually',
    recommendation: 'Add +' + phone.replace(/[^0-9]/g, '') + ' to contacts, open WhatsApp to see profile',
    expected_data: 'Profile photo, About text, Last Seen status, Business info (if applicable)'
  }};
}

// 14. Telegram Check (informational)
async function queryTelegramInfo(phone) {
  return { tool: 'Telegram Check', status: 'info', data: {
    note: 'Search phone number in Telegram',
    recommendation: 'Add contact in Telegram to discover associated account',
    expected_data: 'Username, profile photo, bio, last seen'
  }};
}

// 15. HackerTarget - Reverse DNS/IP lookup
async function queryHackerTarget(phone) {
  return { tool: 'HackerTarget', status: 'info', data: {
    note: 'HackerTarget specializes in domain/IP reconnaissance',
    recommendation: 'Use for investigating domains or IPs associated with this number',
    tool_url: 'https://hackertarget.com'
  }};
}

// 16. Shodan (informational for phone context)
async function queryShodanInfo(phone) {
  return { tool: 'Shodan', status: 'info', data: {
    note: 'Shodan tracks internet-connected devices, not phone numbers directly',
    recommendation: 'Use if you discover IP addresses or devices linked to this number',
    tool_url: 'https://www.shodan.io'
  }};
}

// 17. OSINT Industries (informational)
async function queryOSINTIndustries(phone) {
  return { tool: 'OSINT Industries', status: 'info', data: {
    note: 'OSINT Industries aggregates 600+ sources for phone/email',
    recommendation: 'Visit osint.industries and search this number for comprehensive results',
    tool_url: 'https://osint.industries',
    expected_data: 'Social media accounts, breach data, name, location, photos'
  }};
}

// 18. PhoneInfoga (informational - CLI tool)
async function queryPhoneInfogaInfo(phone) {
  return { tool: 'PhoneInfoga', status: 'info', data: {
    note: 'PhoneInfoga is a CLI/self-hosted tool',
    recommendation: 'Run: phoneinfoga scan -n ' + phone,
    install: 'go install github.com/sundowndev/phoneinfoga/v2/cmd/phoneinfoga@latest',
    expected_data: 'Carrier, country, Google search results, social media mentions'
  }};
}

// 19. Ignorant (informational - CLI tool)
async function queryIgnorantInfo(phone) {
  return { tool: 'Ignorant', status: 'info', data: {
    note: 'Ignorant checks phone registration on social platforms',
    recommendation: 'Run: ignorant ' + phone,
    install: 'pip install ignorant',
    expected_data: 'Snapchat, Instagram, and other platform registration status'
  }};
}

// 20. Sherlock (informational - username search)
async function querySherlockInfo(phone) {
  return { tool: 'Sherlock', status: 'info', data: {
    note: 'Sherlock searches usernames across 400+ sites',
    recommendation: 'Once you discover a username from other tools, run: sherlock <username>',
    install: 'pip install sherlock-project',
    expected_data: 'Social media profiles across 400+ platforms'
  }};
}

async function analyzePhone(phone) {
  const cleaned = phone.replace(/[^0-9+]/g, '');
  let formatted = cleaned;
  if (!formatted.startsWith('+')) {
    if (formatted.startsWith('00')) formatted = '+' + formatted.substring(2);
    else if (formatted.startsWith('0')) formatted = '+92' + formatted.substring(1);
    else formatted = '+' + formatted;
  }

  const results = await Promise.allSettled([
    queryNumverify(formatted),
    queryAbstractAPI(formatted),
    queryVeriphone(formatted),
    queryIPQS(formatted),
    queryNumlookup(formatted),
    queryAPILayer(formatted),
    queryGoogleCSE(formatted),
    queryLeakCheck(formatted),
    queryVirusTotal(formatted),
    queryPhoneFormat(phone),
    queryTruecallerInfo(formatted),
    queryWhatsAppInfo(formatted),
    queryTelegramInfo(formatted),
    queryPhoneInfogaInfo(formatted),
    queryIgnorantInfo(formatted),
    querySherlockInfo(formatted),
    queryOSINTIndustries(formatted),
    queryHackerTarget(formatted),
    queryShodanInfo(formatted),
    queryAbuseIPDB(formatted)
  ]);

  return results.map(r => r.status === 'fulfilled' ? r.value : {
    tool: 'Unknown', status: 'error', data: null, error: r.reason?.message || 'Unknown error'
  });
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const phone = req.query.phone || req.body?.phone;
  if (!phone) return res.status(400).json({ error: 'Phone number is required. Use ?phone=+923001234567' });

  try {
    const results = await analyzePhone(phone);
    res.json({ phone, results, timestamp: new Date().toISOString() });
  } catch (err) {
    res.status(500).json({ error: 'Analysis failed', details: err.message });
  }
};

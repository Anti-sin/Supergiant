import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import multer from 'multer';
import { rateLimit } from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 15_000;

const EMAIL_REGEX = /^[^\s@<>",;:\r\n]+@[^\s@<>",;:\r\n]+\.[^\s@<>",;:\r\n]+$/;
const SENDER_REGEX = /^(?:[^<>@\r\n"]+?\s*<([^\s@<>",;:\r\n]+@[^\s@<>",;:\r\n]+\.[^\s@<>",;:\r\n]+)>|"[^"\r\n]+"\s*<([^\s@<>",;:\r\n]+@[^\s@<>",;:\r\n]+\.[^\s@<>",;:\r\n]+)>|([^\s@<>",;:\r\n]+@[^\s@<>",;:\r\n]+\.[^\s@<>",;:\r\n]+))$/;

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.xlsx',
  '.xls',
  '.csv',
  '.doc',
  '.docx',
  '.png',
  '.jpg',
  '.jpeg',
]);

const ALLOWED_MIMES_BY_EXT = {
  '.pdf': new Set(['application/pdf', 'application/x-pdf', 'application/octet-stream']),
  '.xlsx': new Set([
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
    'application/octet-stream',
  ]),
  '.xls': new Set([
    'application/vnd.ms-excel',
    'application/x-excel',
    'application/octet-stream',
  ]),
  '.csv': new Set([
    'text/csv',
    'application/csv',
    'text/plain',
    'application/vnd.ms-excel',
    'application/octet-stream',
  ]),
  '.doc': new Set([
    'application/msword',
    'application/x-msword',
    'application/octet-stream',
  ]),
  '.docx': new Set([
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/zip',
    'application/octet-stream',
  ]),
  '.png': new Set(['image/png', 'application/octet-stream']),
  '.jpg': new Set(['image/jpeg', 'image/pjpeg', 'application/octet-stream']),
  '.jpeg': new Set(['image/jpeg', 'image/pjpeg', 'application/octet-stream']),
};

const CANONICAL_MIME_BY_EXT = {
  '.pdf': 'application/pdf',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.xls': 'application/vnd.ms-excel',
  '.csv': 'text/csv',
  '.doc': 'application/msword',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

const FIELD_MAX_LENGTHS = {
  requirement: 80,
  fullName: 120,
  company: 200,
  email: 254,
  mobile: 32,
  location: 200,
  distCategory: 200,
  distBrands: 300,
  distQty: 200,
  distDate: 120,
  omPlantType: 200,
  omYear: 32,
  omMonitoring: 200,
  omServices: 400,
  bessType: 120,
  bessUseCase: 300,
  bessPower: 120,
  bessEnergy: 120,
  bessStage: 120,
  epcRoute: 120,
  epcScope: 120,
  epcFlags: 400,
  tradeSide: 80,
  tradeMw: 120,
  tradeDates: 200,
  tradeProfile: 300,
  details: 5000,
  lang: 8,
  website: 200,
};

const FIELD_LABELS = [
  ['requirement', 'Requirement'],
  ['fullName', 'Full name'],
  ['company', 'Company / Organisation'],
  ['email', 'Email'],
  ['mobile', 'Mobile'],
  ['location', 'Site / Delivery location'],
  ['distCategory', 'Product category'],
  ['distBrands', 'Preferred brands / models'],
  ['distQty', 'Quantities / Target capacity'],
  ['distDate', 'Required delivery date'],
  ['omPlantType', 'Plant type & capacity'],
  ['omYear', 'Commissioning year'],
  ['omMonitoring', 'Current monitoring platform'],
  ['omServices', 'Required O&M services'],
  ['bessType', 'BESS configuration'],
  ['bessUseCase', 'BESS use case'],
  ['bessPower', 'Target power (kW / MW)'],
  ['bessEnergy', 'Energy capacity (kWh / MWh) / Duration'],
  ['bessStage', 'Project stage'],
  ['epcRoute', 'EPC project route'],
  ['epcScope', 'EPC delivery scope'],
  ['epcFlags', 'Optional EPC support'],
  ['tradeSide', 'Trading direction'],
  ['tradeMw', 'Quantum (MW)'],
  ['tradeDates', 'Delivery dates'],
  ['tradeProfile', 'Power profile & region'],
  ['details', 'Project details'],
  ['lang', 'Submitted language'],
];

const SERVER_ERRORS = {
  en: {
    rateLimit: 'Too many enquiries submitted. Please try again later.',
    missingName: 'Full name is required.',
    missingContact: 'Email or mobile is required.',
    invalidEmail: 'Please provide a valid email address.',
    missingDetails: 'Project details are required.',
    fieldTooLong: 'One or more fields exceed the maximum allowed length.',
    fileTooLarge: 'File exceeds the 10 MB limit.',
    invalidFileType:
      'Unsupported file type. Allowed: .pdf, .xlsx, .xls, .csv, .doc, .docx, .png, .jpg',
    invalidAttachment: 'Invalid attachment.',
    tooManyFiles: 'Only one attachment is allowed.',
    tooManyFields: 'Too many form fields submitted.',
    invalidJson: 'Invalid JSON payload.',
    originDenied: 'Origin not allowed.',
    notFound: 'Not found.',
    serviceUnavailable: 'Enquiry service is temporarily unavailable. Please try again later.',
    sendFailed: 'We couldn’t send your enquiry. Please try again or email our team.',
  },
  hi: {
    rateLimit: 'बहुत अधिक पूछताछ सबमिट की गई हैं। कृपया कुछ देर बाद फिर प्रयास करें।',
    missingName: 'कृपया अपना पूरा नाम दर्ज करें।',
    missingContact: 'ईमेल या मोबाइल नंबर देना आवश्यक है।',
    invalidEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
    missingDetails: 'कृपया परियोजना का विवरण दें।',
    fieldTooLong: 'एक या अधिक फ़ील्ड अनुमत अधिकतम सीमा से बड़े हैं।',
    fileTooLarge: 'फ़ाइल 10 MB की अधिकतम सीमा से बड़ी है।',
    invalidFileType:
      'यह फ़ाइल प्रकार स्वीकार्य नहीं है। अनुमत फ़ाइलें: .pdf, .xlsx, .xls, .csv, .doc, .docx, .png, .jpg',
    invalidAttachment: 'अमान्य संलग्नक।',
    tooManyFiles: 'केवल एक संलग्नक फ़ाइल की अनुमति है।',
    tooManyFields: 'बहुत अधिक फ़ॉर्म फ़ील्ड सबमिट किए गए हैं।',
    invalidJson: 'अमान्य JSON अनुरोध।',
    originDenied: 'इस ओरिजिन से अनुरोध की अनुमति नहीं है।',
    notFound: 'संसाधन नहीं मिला।',
    serviceUnavailable: 'पूछताछ सेवा अभी उपलब्ध नहीं है। कृपया कुछ देर बाद फिर प्रयास करें।',
    sendFailed: 'आपकी पूछताछ भेजी नहीं जा सकी। कृपया फिर प्रयास करें या हमारी टीम को ईमेल करें।',
  },
};

const getRequestLang = (req) => {
  const bodyLang = String(req.body?.lang || '').trim().toLowerCase();
  if (bodyLang === 'hi') return 'hi';
  if (bodyLang === 'en') return 'en';
  const acceptLang = String(req.headers?.['accept-language'] || '').trim().toLowerCase();
  return acceptLang.startsWith('hi') ? 'hi' : 'en';
};

const sanitizeHeader = (str = '') => String(str).replace(/[\r\n]+/g, ' ').trim();

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function sanitizeFilename(rawName = 'attachment', ext = '') {
  const base = path.basename(String(rawName || 'attachment'));
  const cleaned = base
    .replace(/[\u0000-\u001F\u007F"<>|:*?\\/]+/g, '_')
    .replace(/\s+/g, ' ')
    .trim();
  const safeBase = cleaned || `attachment${ext}`;
  if (safeBase.length <= 120) return safeBase;
  const actualExt = ext || path.extname(safeBase).slice(0, 12);
  const stem = safeBase.slice(0, Math.max(1, 120 - actualExt.length));
  return `${stem}${actualExt}`;
}

export function validateAttachmentSignature(ext, buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) return false;

  const startsWithBytes = (bytes) =>
    buffer.length >= bytes.length && bytes.every((b, i) => buffer[i] === b);

  switch (ext) {
    case '.pdf':
      // %PDF-
      return startsWithBytes([0x25, 0x50, 0x44, 0x46, 0x2d]);
    case '.png':
      // PNG signature
      return startsWithBytes([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    case '.jpg':
    case '.jpeg':
      // JPEG SOI marker
      return startsWithBytes([0xff, 0xd8, 0xff]);
    case '.doc':
    case '.xls':
      // OLE2 Compound File Binary header
      return startsWithBytes([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]);
    case '.docx': {
      // OOXML ZIP archive containing Word package markers
      const isZip =
        startsWithBytes([0x50, 0x4b, 0x03, 0x04]) ||
        startsWithBytes([0x50, 0x4b, 0x05, 0x06]);
      if (!isZip) return false;
      return (
        buffer.includes(Buffer.from('word/')) &&
        buffer.includes(Buffer.from('[Content_Types].xml'))
      );
    }
    case '.xlsx': {
      // OOXML ZIP archive containing Excel package markers
      const isZip =
        startsWithBytes([0x50, 0x4b, 0x03, 0x04]) ||
        startsWithBytes([0x50, 0x4b, 0x05, 0x06]);
      if (!isZip) return false;
      return (
        buffer.includes(Buffer.from('xl/')) &&
        buffer.includes(Buffer.from('[Content_Types].xml'))
      );
    }
    case '.csv': {
      // Reject binary NUL bytes and verify valid UTF-8 text
      if (buffer.includes(0x00)) return false;
      try {
        new TextDecoder('utf-8', { fatal: true }).decode(buffer);
        return true;
      } catch {
        return false;
      }
    }
    default:
      return false;
  }
}

const PURE_NUMBER_REGEX = /^[+-]?\d+(?:\.\d+)?$/;
const CSV_FORMULA_PREFIX_REGEX = /^[ \t\r\n\u0000-\u001F]*[=+\-@]|^[\t\r]/;

/**
 * Neutralizes spreadsheet formula injection in CSV attachments while preserving
 * clean CSV files byte-for-byte. Only called for validated `.csv` uploads.
 * Note: This is NOT equivalent to antivirus/malware scanning.
 */
export function sanitizeCsvContent(buffer) {
  const hasBom =
    buffer.length >= 3 && buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf;
  const rawText = new TextDecoder('utf-8', { fatal: true }).decode(
    hasBom ? buffer.subarray(3) : buffer
  );

  // Parse CSV into rows/cells respecting RFC 4180 double-quoted fields
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  let wasQuoted = false;
  let sanitized = false;

  const pushField = () => {
    let val = field;
    if (
      val.length > 0 &&
      CSV_FORMULA_PREFIX_REGEX.test(val) &&
      !PURE_NUMBER_REGEX.test(val.trim())
    ) {
      val = `'${val}`;
      sanitized = true;
    }
    row.push({ val, quoted: wasQuoted });
    field = '';
    wasQuoted = false;
  };

  for (let i = 0; i < rawText.length; i++) {
    const ch = rawText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (rawText[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"' && field.length === 0) {
      inQuotes = true;
      wasQuoted = true;
    } else if (ch === ',') {
      pushField();
    } else if (ch === '\r') {
      pushField();
      rows.push(row);
      row = [];
      if (rawText[i + 1] === '\n') i += 1;
    } else if (ch === '\n') {
      pushField();
      rows.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0 || wasQuoted) {
    pushField();
    rows.push(row);
  }

  if (!sanitized) {
    return { buffer, sanitized: false };
  }

  const newline = rawText.includes('\r\n') ? '\r\n' : '\n';
  const serialized = rows
    .map((cells) =>
      cells
        .map(({ val, quoted }) => {
          if (quoted || /[",\r\n]/.test(val)) {
            return `"${val.replace(/"/g, '""')}"`;
          }
          return val;
        })
        .join(',')
    )
    .join(newline);
  const trailingNewline =
    rawText.endsWith('\r\n') ? '\r\n' : rawText.endsWith('\n') ? '\n' : '';
  const output = (hasBom ? '\uFEFF' : '') + serialized + trailingNewline;
  return { buffer: Buffer.from(output, 'utf8'), sanitized: true };
}

export function parseAllowedOrigins({ allowedOrigin = '', stagingOrigin = '', isProd = false }) {
  const errors = [];
  const origins = new Set();

  const addOriginList = (raw, varName, requireHttps) => {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return;
    for (const part of trimmed.split(',')) {
      const candidate = part.trim();
      if (!candidate) continue;
      if (candidate.includes('*')) {
        errors.push(`${varName} must not contain wildcard origins.`);
        continue;
      }
      let parsed;
      try {
        parsed = new URL(candidate);
      } catch {
        errors.push(`${varName} contains an invalid URL.`);
        continue;
      }
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        errors.push(`${varName} must use http:// or https://.`);
        continue;
      }
      if (requireHttps && parsed.protocol !== 'https:') {
        errors.push(`${varName} must use https:// in production.`);
        continue;
      }
      if (parsed.pathname !== '/' || parsed.search || parsed.hash) {
        errors.push(`${varName} must contain bare origins only (no path, query, or hash).`);
        continue;
      }
      origins.add(parsed.origin);
    }
  };

  if (!String(allowedOrigin || '').trim()) {
    if (isProd) {
      errors.push('ALLOWED_ORIGIN is required in production.');
    } else {
      origins.add('http://localhost:5173');
    }
  } else {
    addOriginList(allowedOrigin, 'ALLOWED_ORIGIN', isProd);
  }

  if (String(stagingOrigin || '').trim()) {
    addOriginList(stagingOrigin, 'STAGING_ORIGIN', isProd);
  }

  return { origins, errors };
}

export function validateEnv(env = process.env) {
  const isProd = String(env.NODE_ENV || '').trim().toLowerCase() === 'production';
  const errors = [];

  const portRaw = env.PORT !== undefined && String(env.PORT).trim() !== '' ? String(env.PORT).trim() : '3001';
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push('PORT must be an integer between 1 and 65535.');
  }

  const trustProxyRaw =
    env.TRUST_PROXY_HOPS !== undefined && String(env.TRUST_PROXY_HOPS).trim() !== ''
      ? String(env.TRUST_PROXY_HOPS).trim()
      : '1';
  const trustProxyHops = Number(trustProxyRaw);
  if (!Number.isInteger(trustProxyHops) || trustProxyHops < 0 || trustProxyHops > 5) {
    errors.push('TRUST_PROXY_HOPS must be an integer between 0 and 5.');
  }

  const { origins: allowedOrigins, errors: corsErrors } = parseAllowedOrigins({
    allowedOrigin: env.ALLOWED_ORIGIN,
    stagingOrigin: env.STAGING_ORIGIN,
    isProd,
  });
  errors.push(...corsErrors);

  const resendApiKey = String(env.RESEND_API_KEY || '').trim();
  const enquiryFrom = String(env.ENQUIRY_FROM || '').trim();
  const enquiryTo = String(env.ENQUIRY_TO || '').trim();

  const mailErrors = [];
  if (!resendApiKey) mailErrors.push('RESEND_API_KEY is required.');
  if (!enquiryFrom) {
    mailErrors.push('ENQUIRY_FROM is required.');
  } else if (!SENDER_REGEX.test(enquiryFrom)) {
    mailErrors.push('ENQUIRY_FROM must be a valid email address or "Name" <email@domain>.');
  }
  if (!enquiryTo) {
    mailErrors.push('ENQUIRY_TO is required.');
  } else if (enquiryTo.includes(',') || !EMAIL_REGEX.test(enquiryTo)) {
    mailErrors.push('ENQUIRY_TO must be a single valid email address.');
  }

  const mailConfigured = mailErrors.length === 0;
  if (isProd) {
    errors.push(...mailErrors);
  }

  return {
    ok: errors.length === 0,
    isProd,
    port,
    trustProxyHops,
    allowedOrigins,
    resendApiKey,
    enquiryFrom,
    enquiryTo,
    mailConfigured,
    errors,
  };
}

export async function sendViaResend({
  fetchImpl = globalThis.fetch,
  apiKey,
  from,
  to,
  replyTo,
  subject,
  text,
  html,
  attachments = [],
}) {
  const payload = {
    from,
    to: [to],
    subject,
    text,
    html,
  };
  if (replyTo) payload.reply_to = replyTo;
  if (attachments.length > 0) {
    payload.attachments = attachments.map((att) => ({
      filename: att.filename,
      content: att.content.toString('base64'),
      content_type: att.contentType,
    }));
  }

  const response = await fetchImpl(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
  });

  if (!response.ok) {
    let errorName = 'RESEND_HTTP_ERROR';
    try {
      const data = await response.json();
      if (data && typeof data.name === 'string') errorName = data.name;
    } catch {
      // Ignore non-JSON error body
    }
    const err = new Error('Email provider rejected request.');
    err.name = errorName;
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  return { id: data?.id || null };
}

function buildEmailContent(body, attachmentInfo) {
  const lines = [];
  const rowsHtml = [];

  for (const [key, label] of FIELD_LABELS) {
    const val = String(body[key] || '').trim();
    if (!val) continue;
    lines.push(`${label}: ${val}`);
    rowsHtml.push(
      `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #DEDCD6;font-weight:600;color:#202020;vertical-align:top;width:220px;">${escapeHtml(label)}</td>
        <td style="padding:8px 12px;border-bottom:1px solid #DEDCD6;color:#202020;white-space:pre-wrap;">${escapeHtml(val)}</td>
      </tr>`
    );
  }

  if (attachmentInfo) {
    const sizeKb = Math.round(attachmentInfo.size / 1024);
    lines.push(`Attachment: ${attachmentInfo.filename} (${sizeKb} KB)`);
    rowsHtml.push(
      `<tr>
        <td style="padding:8px 12px;border-bottom:1px solid #DEDCD6;font-weight:600;color:#202020;">Attachment</td>
        <td style="padding:8px 12px;border-bottom:1px solid #DEDCD6;color:#202020;">${escapeHtml(attachmentInfo.filename)} (${sizeKb} KB)</td>
      </tr>`
    );
  }

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F6F4EF;padding:24px;">
      <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #DEDCD6;">
        <div style="background:#202020;color:#FFFFFF;padding:18px 24px;border-bottom:2px solid #8D7243;">
          <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#8D7243;">Supergiant Power Corporation</div>
          <h2 style="margin:6px 0 0;font-size:20px;font-weight:600;">New Website Enquiry</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml.join('')}
        </table>
      </div>
    </div>
  `;

  return { text: lines.join('\n'), html };
}

export function createApp(config, { fetchImpl = globalThis.fetch, logger = console } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', config.trustProxyHops);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin: (origin, cb) => {
        // Allow server-to-server requests & health probes with no Origin header
        if (!origin) return cb(null, true);
        const normalized = String(origin).trim().replace(/\/+$/, '');
        if (config.allowedOrigins.has(normalized)) {
          return cb(null, true);
        }
        const err = new Error('Origin not allowed.');
        err.code = 'CORS_DENIED';
        err.status = 403;
        return cb(err);
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept-Language'],
      credentials: false,
      maxAge: 600,
    })
  );

  app.use(express.json({ limit: '64kb' }));

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: MAX_FILE_BYTES,
      files: 1,
      fields: 35,
      fieldSize: 32 * 1024,
      fieldNameSize: 64,
      parts: 40,
    },
    fileFilter: (req, file, cb) => {
      // Abort before buffering attachment if honeypot was already sent earlier in multipart stream
      if (String(req.body?.website || '').trim() !== '') {
        const err = new Error('HONEYPOT_TRIGGERED');
        err.code = 'HONEYPOT_TRIGGERED';
        return cb(err);
      }

      const ext = path.extname(file.originalname || '').toLowerCase();
      if (!ALLOWED_EXTENSIONS.has(ext)) {
        const err = new Error('INVALID_FILE_TYPE');
        err.code = 'INVALID_FILE_TYPE';
        return cb(err);
      }

      const mime = String(file.mimetype || '').trim().toLowerCase();
      const allowedMimes = ALLOWED_MIMES_BY_EXT[ext];
      if (!allowedMimes || (mime && !allowedMimes.has(mime))) {
        const err = new Error('INVALID_FILE_TYPE');
        err.code = 'INVALID_FILE_TYPE';
        return cb(err);
      }

      cb(null, true);
    },
  });

  app.get('/api/health', (_req, res) => {
    if (!config.mailConfigured) {
      return res.status(503).json({
        ok: false,
        status: 'misconfigured',
        provider: 'resend',
        configured: false,
      });
    }
    return res.status(200).json({
      ok: true,
      status: 'ok',
      provider: 'resend',
      configured: true,
    });
  });

  const enquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (req, res) => {
      const msgs = SERVER_ERRORS[getRequestLang(req)];
      res.status(429).json({ ok: false, error: msgs.rateLimit });
    },
  });

  const preParseHoneypot = (req, res, next) => {
    if (req.is('application/json') && String(req.body?.website || '').trim() !== '') {
      logger.log('[enquiry] Honeypot triggered; request dropped');
      return res.status(200).json({ ok: true });
    }
    return next();
  };

  app.post('/api/enquiry', enquiryLimiter, preParseHoneypot, (req, res, next) => {
    upload.single('attachment')(req, res, async (uploadErr) => {
      const msgs = SERVER_ERRORS[getRequestLang(req)];

      if (uploadErr) {
        if (uploadErr.code === 'HONEYPOT_TRIGGERED') {
          logger.log('[enquiry] Honeypot triggered before attachment buffer; request dropped');
          return res.status(200).json({ ok: true });
        }
        return next(uploadErr);
      }

      try {
        const body = req.body || {};

        // Fallback honeypot check in case bot sent `website` after the file part
        if (String(body.website || '').trim() !== '') {
          logger.log('[enquiry] Honeypot triggered; request dropped');
          return res.status(200).json({ ok: true });
        }

        // Enforce field length caps
        for (const [field, maxLen] of Object.entries(FIELD_MAX_LENGTHS)) {
          if (body[field] !== undefined && String(body[field]).length > maxLen) {
            return res.status(400).json({ ok: false, error: msgs.fieldTooLong });
          }
        }

        const fullName = String(body.fullName || '').trim();
        const email = String(body.email || '').trim();
        const mobile = String(body.mobile || '').trim();
        const details = String(body.details || '').trim();
        const requirement = String(body.requirement || 'General enquiry').trim();

        if (!fullName) {
          return res.status(400).json({ ok: false, error: msgs.missingName });
        }
        if (!email && !mobile) {
          return res.status(400).json({ ok: false, error: msgs.missingContact });
        }
        if (email && !EMAIL_REGEX.test(email)) {
          return res.status(400).json({ ok: false, error: msgs.invalidEmail });
        }
        if (!details) {
          return res.status(400).json({ ok: false, error: msgs.missingDetails });
        }

        let attachmentPayload = null;
        if (req.file) {
          const ext = path.extname(req.file.originalname || '').toLowerCase();
          if (!ALLOWED_EXTENSIONS.has(ext) || !validateAttachmentSignature(ext, req.file.buffer)) {
            return res.status(400).json({ ok: false, error: msgs.invalidFileType });
          }
          let fileBuffer = req.file.buffer;
          let csvSanitized = false;
          if (ext === '.csv') {
            const csvResult = sanitizeCsvContent(fileBuffer);
            fileBuffer = csvResult.buffer;
            csvSanitized = csvResult.sanitized;
          }
          const safeFilename = sanitizeFilename(req.file.originalname, ext);
          attachmentPayload = {
            filename: safeFilename,
            content: fileBuffer,
            contentType: CANONICAL_MIME_BY_EXT[ext] || 'application/octet-stream',
            size: fileBuffer.length,
            csvSanitized,
          };
        }

        // Fail safely — never fall back to any temporary email service
        if (!config.mailConfigured) {
          logger.error('[enquiry] Mail provider not configured');
          return res.status(503).json({ ok: false, error: msgs.serviceUnavailable });
        }

        const { text, html } = buildEmailContent(body, attachmentPayload);
        const safeReplyTo = email && EMAIL_REGEX.test(email) ? email : undefined;
        const safeSubject = sanitizeHeader(`[SPC Enquiry] ${requirement} — ${fullName}`);

        const result = await sendViaResend({
          fetchImpl,
          apiKey: config.resendApiKey,
          from: config.enquiryFrom,
          to: config.enquiryTo,
          replyTo: safeReplyTo,
          subject: safeSubject,
          text,
          html,
          attachments: attachmentPayload ? [attachmentPayload] : [],
        });

        logger.log('[enquiry] Accepted', {
          messageId: result.id,
          provider: 'resend',
          hasAttachment: Boolean(attachmentPayload),
          ...(attachmentPayload?.csvSanitized ? { csvSanitized: true } : {}),
        });

        return res.status(200).json({
          ok: true,
          messageId: result.id,
          provider: 'resend',
        });
      } catch (err) {
        return next(err);
      }
    });
  });

  // JSON 404 handler
  app.use((req, res) => {
    const msgs = SERVER_ERRORS[getRequestLang(req)];
    res.status(404).json({ ok: false, error: msgs.notFound });
  });

  // Centralised JSON error handler
  app.use((err, req, res, _next) => {
    const msgs = SERVER_ERRORS[getRequestLang(req)];

    if (err?.code === 'CORS_DENIED') {
      return res.status(403).json({ ok: false, error: msgs.originDenied });
    }
    if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
      return res.status(400).json({ ok: false, error: msgs.invalidJson });
    }
    if (err?.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ ok: false, error: msgs.fileTooLarge });
    }
    if (err?.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ ok: false, error: msgs.tooManyFiles });
    }
    if (
      err?.code === 'LIMIT_FIELD_COUNT' ||
      err?.code === 'LIMIT_PART_COUNT' ||
      err?.code === 'LIMIT_FIELD_KEY'
    ) {
      return res.status(400).json({ ok: false, error: msgs.tooManyFields });
    }
    if (err?.code === 'LIMIT_FIELD_VALUE') {
      return res.status(400).json({ ok: false, error: msgs.fieldTooLong });
    }
    if (err?.code === 'INVALID_FILE_TYPE') {
      return res.status(400).json({ ok: false, error: msgs.invalidFileType });
    }
    if (err?.name === 'MulterError') {
      return res.status(400).json({ ok: false, error: msgs.invalidAttachment });
    }

    // Log sanitized error metadata only (no PII, payloads, or secrets)
    logger.error('[enquiry] Request failed', {
      name: err?.name || 'Error',
      code: err?.code || err?.status || 'UNKNOWN',
    });

    return res.status(500).json({ ok: false, error: msgs.sendFailed });
  });

  return app;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const config = validateEnv(process.env);
  if (!config.ok) {
    console.error('[server] Invalid configuration — refusing to start:');
    for (const msg of config.errors) {
      console.error(`  - ${msg}`);
    }
    process.exit(1);
  }

  if (!config.mailConfigured) {
    console.warn(
      '[server] WARNING: Resend mail variables (RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO) are not configured. /api/health will return 503 and /api/enquiry will fail safely with 503.'
    );
  }

  const app = createApp(config);
  app.listen(config.port, '0.0.0.0', () => {
    console.log(
      `[server] SPC enquiry API listening on port ${config.port} (env=${config.isProd ? 'production' : 'development'}, provider=resend, configured=${config.mailConfigured})`
    );
  });
}

/**
 * In-memory rate limiting for lead form submissions
 * Tracks submissions per IP address
 */

interface RateLimitConfig {
  maxSubmissions: number;
  windowMs: number; // milliseconds
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxSubmissions: 3, // 3 submissions
  windowMs: 60 * 60 * 1000, // per hour
};

// Map of IP -> array of submission timestamps
const submissionMap = new Map<string, number[]>();

export function checkRateLimit(
  ipAddress: string,
  config: RateLimitConfig = DEFAULT_CONFIG
): boolean {
  const now = Date.now();
  const submissions = submissionMap.get(ipAddress) || [];

  // Remove submissions outside the time window
  const recentSubmissions = submissions.filter(
    (timestamp) => now - timestamp < config.windowMs
  );

  // Check if rate limit exceeded
  if (recentSubmissions.length >= config.maxSubmissions) {
    return false; // Rate limited
  }

  // Add new submission timestamp
  recentSubmissions.push(now);
  submissionMap.set(ipAddress, recentSubmissions);

  return true; // Not rate limited
}

export function getRateLimitStatus(
  ipAddress: string,
  config: RateLimitConfig = DEFAULT_CONFIG
): {
  allowed: boolean;
  submissionsRemaining: number;
  resetTime: number; // milliseconds until reset
} {
  const now = Date.now();
  const submissions = submissionMap.get(ipAddress) || [];

  // Remove submissions outside the time window
  const recentSubmissions = submissions.filter(
    (timestamp) => now - timestamp < config.windowMs
  );

  const submissionsRemaining = Math.max(
    0,
    config.maxSubmissions - recentSubmissions.length
  );
  const oldestSubmission = recentSubmissions[0];
  const resetTime = oldestSubmission
    ? oldestSubmission + config.windowMs - now
    : 0;

  return {
    allowed: submissionsRemaining > 0,
    submissionsRemaining,
    resetTime: Math.max(0, resetTime),
  };
}

/**
 * Extract client IP from request headers
 * Handles proxies and direct connections
 */
export function getClientIp(request: Request): string {
  // Check for X-Forwarded-For header (proxy/load balancer)
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }

  // Check for X-Real-IP header (nginx, etc)
  const realIp = request.headers.get('x-real-ip');
  if (realIp) {
    return realIp;
  }

  // Fallback to connection IP
  // Note: In Node.js, this would need socket info; for Vercel edge functions,
  // we can use the forwarded header or default to a placeholder
  return 'unknown';
}

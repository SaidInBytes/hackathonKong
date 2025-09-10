import { logger } from "@utils";

const JIRA_API_BASE_URL = process.env.JIRA_API_BASE_URL || '';
const JIRA_EMAIL = process.env.JIRA_EMAIL || '';
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN || '';

const getAuthHeader = () => {
  const token = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');
  return `Basic ${token}`;
};
export const createCustomerRequest = async (
  serviceDeskId: string,
  requestTypeId: string,
  summary: string,
  description: string
) => {
  const url = `${JIRA_API_BASE_URL}/rest/servicedeskapi/request`;

  // Log the request details
  logger.info(`[JIRA] Creating customer request - ServiceDesk ID: ${serviceDeskId}, RequestType ID: ${requestTypeId}, Summary: ${summary}`);

  const body = {
    serviceDeskId,
    requestTypeId,
    requestFieldValues: {
      summary,
      description,
    },
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': getAuthHeader(),
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      logger.error(`[JIRA] Failed to create request - Status: ${res.status}, StatusText: ${res.statusText}`);
      throw new Error(`Failed to create request: ${res.statusText}`);
    }

    // Log successful response
    const responseJson = await res.json();
    logger.info(`[JIRA] Successfully created request - Response: ${JSON.stringify(responseJson)}`);

    return responseJson;
  } catch (error: any) {
    // Log any errors during the process
    logger.error(`[JIRA] Error while creating customer request: ${error.message}`);
    throw error;
  }
};

export const getCustomerRequest = async (issueIdOrKey: string) => {
  const url = `${JIRA_API_BASE_URL}/rest/servicedeskapi/request/${issueIdOrKey}`;

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': getAuthHeader(),
      'Accept': 'application/json',
    },
  });

  if (!res.ok) throw new Error(`Failed to get request: ${res.statusText}`);
  return res.json();
};

export const addCommentToRequest = async (issueIdOrKey: string, comment: string, isPublic = true) => {
  const url = `${JIRA_API_BASE_URL}/rest/servicedeskapi/request/${issueIdOrKey}/comment`;

  const body = {
    body: comment,
    public: isPublic,
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': getAuthHeader(),
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Failed to add comment: ${res.statusText}`);
  return res.json();
};

export const getRequestStatus = async (issueIdOrKey: string) => {
  const url = `${JIRA_API_BASE_URL}/rest/servicedeskapi/request/${issueIdOrKey}/status`;

  const res = await fetch(url, {
    method: 'GET',
    headers: {
      'Authorization': getAuthHeader(),
      'Accept': 'application/json',
    },
  });

  if (!res.ok) throw new Error(`Failed to get status: ${res.statusText}`);
  return res.json();
};

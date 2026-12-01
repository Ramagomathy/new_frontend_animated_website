
export const integrationNames = [
  'HubSpot',
  'Pipedrive',
  'Zoho',
  'GoHighLevel',
  'Zapier',
  'CSV export',
  'ChatGPT',
  'Claude',
];

export const integrationDescriptions: Record<string, string> = {
  HubSpot: 'Send selected Doot contacts to HubSpot and keep relationship context close to your CRM workflow.',
  Pipedrive: 'Bring a connection into Pipedrive so the next sales step stays tied to the person.',
  Zoho: 'Carry selected contacts from Doot into Zoho and continue your relationship workflow there.',
  GoHighLevel: 'Connect a Doot contact to a GoHighLevel workflow when it is time to follow up.',
  Zapier: 'Use Zapier to connect Doot information with the other tools in your workflow.',
  'CSV export': 'Export the contacts you choose as a clean CSV and bring them into another tool.',
  ChatGPT: 'Ask about your own saved contacts and relationship context through an MCP connection.',
  Claude: 'Use your Doot relationship memory in Claude through an MCP connection.',
};

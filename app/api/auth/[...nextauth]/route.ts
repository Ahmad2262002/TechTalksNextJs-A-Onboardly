import { handlers } from "@/auth" // Referring to the auth.ts we just created
export const { GET, POST } = handlers

//Since this is a catch-all dynamic route, it will respond to all the relevant Auth.js API routes so that your application can interact with the chosen OAuth provider using the OAuth 2 protocol.
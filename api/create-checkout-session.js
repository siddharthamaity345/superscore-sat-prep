export default async function handler(request, response) {
    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return response.status(405).json({ error: "Method not allowed" });
    }
  
    if (!process.env.STRIPE_SECRET_KEY) {
      return response.status(200).json({
        message:
          "Checkout UI is ready. Add Stripe keys in Vercel when you are ready to accept real payments."
      });
    }
  
    return response.status(501).json({
      message:
        "Stripe key detected. Install Stripe and create a Checkout Session in this endpoint before going live."
    });
  }
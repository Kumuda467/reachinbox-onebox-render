import { Request, Response } from "express";
import client from "../utils/elasticClient";

export const searchEmails = async (req: Request, res: Response) => {
  try {
    const query = req.query.q as string;

    const result = await client.search({
      index: "emails",
      body: {
        query: {
          multi_match: {
            query,
            fields: ["subject", "body"]
          }
        }
      }
    });

    const hits = result.hits.hits.map((hit: any) => hit._source);
    res.json({ total: result.hits.total.value, hits });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Search failed", error });
  }
};

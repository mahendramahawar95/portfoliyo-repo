import { NextFunction, Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { CreateContactInput } from "../validations/schema";

export const createContact = async (
  req: Request<{}, {}, CreateContactInput>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const contact = await prisma.contact.create({ data: req.body });
    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

export const getContacts = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json({ success: true, data: contacts });
  } catch (error) {
    next(error);
  }
};

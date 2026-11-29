// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { OAuth2Client } from 'google-auth-library';
import { Request, Response } from 'express';
import User from './User';
import Chat from '../chat/Chat';

export async function userPostController(req: Request, res: Response) {
  const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const googleClientId = process.env.GOOGLE_CLIENT_ID;
  const oauth2Client = new OAuth2Client(googleClientId, googleClientSecret);
  const googleToken = req.body.token;

  try {
    const google_ticket = await oauth2Client.verifyIdToken({
      audience: googleClientId,
      idToken: googleToken
    });
    const payload = google_ticket.getPayload();

    if (!payload) {
      return res.status(500).json({ message: 'Cannot get user details from the token' });
    }

    const email = payload.email;
    const name = payload.name;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    let user = await User.findOne({ where: { email } });

    if (!user) {
      user = await User.create({ name, email });
    }

    const token = await user.createAuthJwtToken();
    res.setHeader('auth-token', token);
    return res.status(200).json(user);
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
}

export async function userGetController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  return res.status(200).json(user);
}

export async function userPatchController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const name = req.body.name || user.name;
  await user.update({ name });
  return res.status(200).json(user);
}

export async function userDeleteController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  await Chat.destroy({ where: { userId: userID } });
  await user.destroy();
  return res.status(200).json({ message: 'User deleted'})
}

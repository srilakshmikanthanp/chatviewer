// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import { Request, Response } from 'express';
import User from '../user/User';
import Chat from './Chat';

export async function postChatController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const chat = await user.createChat({
    name: req.body.name,
    driveFileId: req.body.driveFileId,
  });

  return res.status(200).json({
    chatId: chat.chatId,
    userId: chat.userId,
    name: chat.name,
    driveFileId: chat.driveFileId,
    createdAt: chat.createdAt,
    updatedAt: chat.updatedAt
  });
}

export async function getAllChatsController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const perPage = req.query['perPage'] ? +req.query['perPage'] : 10;
  const page = req.query['page'] ? +req.query['page'] : 1;
  const sortBy = req.query['sortBy'];

  if (!perPage || !page) {
    return res.status(400).json({ message: 'Invalid perPage or page' });
  }

  if (typeof sortBy !== 'string' || !['createdAt', "name" , 'updatedAt'].includes(sortBy)) {
    return res.status(400).json({
      message: 'shortBy Should be name, createdAt or updatedAt'
    });
  }

  const order: [string, string][] = [];
  if (sortBy === 'updatedAt') {
    order.push([sortBy, 'DESC']);
  } else {
    order.push([sortBy, 'ASC']);
  }

  const { count, rows } = await Chat.findAndCountAll({
    where: { userId: userID },
    order: order,
    limit: perPage,
    offset: perPage * (page - 1),
    attributes: ['chatId', 'userId', 'name', 'driveFileId', 'createdAt', 'updatedAt']
  });

  const chats = rows.map((chat) => {
    return {
      chatId: chat.chatId,
      userId: chat.userId,
      name: chat.name,
      driveFileId: chat.driveFileId,
      createdAt: chat.createdAt,
      updatedAt: chat.updatedAt
    };
  });

  if (perPage && page) {
    const topMostUrl  =   `${req.protocol}://${req.get('host')}${req.originalUrl}`;
    const totalPages  =   Math.ceil(count / perPage);
    const links       =   [];

    if (page > 1) {
      links.push(`<${topMostUrl}?page=${page - 1}&per_page=${perPage}>; rel="prev"`);
    }

    if (page < totalPages) {
      links.push(`<${topMostUrl}?page=${page + 1}&per_page=${perPage}>; rel="next"`);
    }

    res.setHeader('Link', links.join(', '));
  }

  return res.status(200).json(chats);
}

export async function getChatByIdController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const chatId = +req.params.chat_id;
  const chat = await Chat.findOne({ where: { chatId: chatId, userId: userID } });

  if (!chat) {
    return res.status(404).json({ message: 'Chat not found' });
  }

  return res.status(200).json({
    chatId: chat.chatId,
    userId: chat.userId,
    name: chat.name,
    driveFileId: chat.driveFileId,
    createdAt: chat.createdAt,
    updatedAt: chat.updatedAt
  });
}

export async function patchChatByIdController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const chatId = +req.params.chat_id;
  const name = req.body.name;

  const result = await Chat.update({ name: name }, { where: { userId: userID, chatId: chatId } });

  if (result[0] != 1) {
    return res.status(404).json({ message: 'Chat not found' });
  }

  const chat = await Chat.findOne({ where: { userId: userID, chatId: chatId } });

  if (!chat) {
    return res.status(404).json({ message: 'Chat not found' });
  }

  return res.status(200).json({
    chatId: chat.chatId,
    userId: chat.userId,
    name: chat.name,
    driveFileId: chat.driveFileId,
    createdAt: chat.createdAt,
    updatedAt: chat.updatedAt
  });
}

export async function deleteChatByIdController(req: Request, res: Response) {
  const userID = +res.locals.user_auth_payload?.userId

  if (!userID) {
    return res.status(403).json({ message: 'Not a valid token' });
  }

  const user = await User.findOne({ where: { userId: userID } });

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const chatId = +req.params.chat_id;
  const chat = await Chat.findOne({ where: { chatId: chatId, userId: userID } });

  if (!chat) {
    return res.status(404).json({ message: 'Chat not found' });
  }

  await chat.destroy();

  return res.status(200).json({ message: 'ok' });
}

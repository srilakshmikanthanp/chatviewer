// Copyright (c) 2022 Sri Lakshmi Kanthan P
//
// This software is released under the MIT License.
// https://opensource.org/licenses/MIT

import {
  deleteChatByIdController,
  postChatController,
  getAllChatsController,
  getChatByIdController,
  patchChatByIdController,
} from './chatController';
import { postChatValidator, patchChatValidator } from './chatValidator';
import { authenticator } from '../middlewares';
import { Router } from 'express';

const router = Router({ mergeParams: true });

router.post(
  '/',

  authenticator,
  postChatValidator,
  postChatController
);

router.delete(
  '/:chat_id',

  authenticator,
  deleteChatByIdController
);

router.get(
  '/',

  authenticator,
  getAllChatsController
);

router.get(
  '/:chat_id',

  authenticator,
  getChatByIdController
);

router.patch(
  '/:chat_id',

  authenticator,
  patchChatValidator,
  patchChatByIdController
);

export default router;

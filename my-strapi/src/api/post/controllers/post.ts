// src/api/posts/controllers/posts.ts
import { factories } from '@strapi/strapi';

export default factories.createCoreController('api::post.post', ({ strapi }) => ({
  async create(ctx) {
    ctx.request.body.data = ctx.request.body.data || {};

    if (ctx.state.user && ctx.state.user.id) {
      ctx.request.body.data.users_permissions_user = ctx.state.user.id;
    }

    const response = await super.create(ctx);

    const createdId = response?.data?.id;
    if (createdId) {
      const populated: any = await strapi.entityService.findOne(
        'api::post.post',
        createdId,
        { populate: ['users_permissions_user'] }
      );

      // remove sensitive user fields if present
      const userObj = populated?.users_permissions_user;
      if (userObj) {
        if (userObj.password) delete userObj.password;
        if (userObj.resetPasswordToken) delete userObj.resetPasswordToken;
        if (userObj.confirmationToken) delete userObj.confirmationToken;
      }

      return { data: populated, meta: {} };
    }

    return response;
  },
}));

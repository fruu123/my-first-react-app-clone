"use strict";

module.exports = {
  async find(ctx) {
    const entities = await strapi.entityService.findMany('api::custom-user.custom-user', ctx.query);
    ctx.body = { data: entities };
  },

  async findOne(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.entityService.findOne('api::custom-user.custom-user', id, ctx.query);
    ctx.body = { data: entity };
  },

  async create(ctx) {
    const payload = ctx.request.body?.data ?? ctx.request.body;
    const entity = await strapi.entityService.create('api::custom-user.custom-user', { data: payload });
    ctx.body = { data: entity };
  },

  async update(ctx) {
    const { id } = ctx.params;
    const payload = ctx.request.body?.data ?? ctx.request.body;
    const entity = await strapi.entityService.update('api::custom-user.custom-user', id, { data: payload });
    ctx.body = { data: entity };
  },

  async delete(ctx) {
    const { id } = ctx.params;
    const entity = await strapi.entityService.delete('api::custom-user.custom-user', id);
    ctx.body = { data: entity };
  },
};

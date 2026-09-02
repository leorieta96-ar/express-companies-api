import { UserGetAll } from "../../User/application/UserGetAll/UserGetAll";
import { UserGetOneById } from "../../User/application/UserGetOneById/UserGetOneById";
import { UserCreate } from "../../User/application/UserCreate/UserCreate";
import { UserEdit } from "../../User/application/UserEdit/UserEdit";
import { UserDelete } from "../../User/application/UserDelete/UserDelete";
import { UserLogin } from "../../User/application/UserLogin/UserLogin";
import { MongooseUserRepository } from "../../../lib/User/infrastructure/mongo/UserRepository";
import { TokenService } from "../../User/infrastructure/TokenService";

import { ProductGetAll } from "../../Product/application/ProductGetAll/ProductGetAll";
import { ProductGetOneById } from "../../Product/application/ProductGetOneById/ProductGetOneById";
import { ProductCreate } from "../../Product/application/ProductCreate/ProductCreate";
import { ProductEdit } from "../../Product/application/ProductEdit/ProductEdit";
import { ProductDelete } from "../../Product/application/ProductDelete/ProductDelete";
import { MongoProductRepository } from "../../Product/infrastructure/MongoProductRepository";
import { MongoSaleRepository } from "../../Sales/infrastructure/MongoSaleRepository";
import { SaleGetAll } from "../../Sales/application/SaleGetAll/SaleGetAll";
import { SaleGetOneById } from "../../Sales/application/SaleGetOneById/SaleGetOneById";
import { SaleCreate } from "../../Sales/application/SaleCreate/SaleCreate";
import { SaleEdit } from "../../Sales/application/SaleEdit/SaleEdit";
import { SaleDelete } from "../../Sales/application/SaleDelete/SaleDelete";
import { MongoPaymentRepository } from "../../Sales/infrastructure/MongoPaymentRepository";
import { BusinessGetAll } from "../../Business/application/BusinessGetAll/BusinessGetAll";
import { BusinessGetOneById } from "../../Business/application/BusinessGetOneById/BusinessGetOneById";
import { BusinessCreate } from "../../Business/application/BusinessCreate/BusinessCreate";
import { BusinessEdit } from "../../Business/application/BusinessEdit/BusinessEdit";
import { BusinessDelete } from "../../Business/application/BusinessDelete/BusinessDelete";
import { MongoBusinessRepository } from "../../Business/infrastructure/MongoBusinessRepository";
import { env } from "./env";

const userRepository = new MongooseUserRepository();
const productRepository = new MongoProductRepository();
const businessRepository = new MongoBusinessRepository();
const saleRepository = new MongoSaleRepository();
const paymentRepository = new MongoPaymentRepository();
const tokenService = new TokenService(
  env.JWT_SECRET,
  env.JWT_EXPIRES_IN,
  env.JWT_REFRESH_SECRET,
  env.JWT_REFRESH_EXPIRES_IN,
);

export const ServiceContainer = {
  tokenService,
  user: {
    getAll: new UserGetAll(userRepository),
    getOneById: new UserGetOneById(userRepository),
    login: new UserLogin(userRepository, tokenService),
    create: new UserCreate(userRepository),
    edit: new UserEdit(userRepository),
    delete: new UserDelete(userRepository),
  },
  product: {
    getAll: new ProductGetAll(productRepository),
    getOneById: new ProductGetOneById(productRepository),
    create: new ProductCreate(productRepository),
    edit: new ProductEdit(productRepository),
    delete: new ProductDelete(productRepository),
  },
  business: {
    getAll: new BusinessGetAll(businessRepository),
    getOneById: new BusinessGetOneById(businessRepository),
    create: new BusinessCreate(businessRepository),
    edit: new BusinessEdit(businessRepository),
    delete: new BusinessDelete(businessRepository),
  },
  sale: {
    getAll: new SaleGetAll(saleRepository),
    getOneById: new SaleGetOneById(saleRepository),
    create: new SaleCreate(saleRepository),
    edit: new SaleEdit(saleRepository),
    delete: new SaleDelete(saleRepository),
  },
  payment: {
    repository: paymentRepository,
  },
};

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import Stripe from 'stripe';

@Injectable()
export class CustomerService {
  private stripe: Stripe;

  constructor(
    @InjectRepository(Customer)
    private readonly customerRepo: Repository<Customer>,
  ) {
    const apiKey = process.env.STRIPE_SECRET_KEY;
    if (!apiKey) throw new Error('STRIPE_SECRET_KEY no definida');
    this.stripe = new Stripe(apiKey, { apiVersion: '2025-07-30.basil' });
  }

  /**async create(dto: CreateCustomerDto): Promise<Customer> {
    const stripeCustomer = await this.stripe.customers.create({
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      address: {
        line1: dto.address_line1,
        city: dto.city,
        country: dto.country,
      },
    });

    const customer = this.customerRepo.create({
      ...dto,
      stripeCustomerId: stripeCustomer.id,
    });
    return this.customerRepo.save(customer);
  }
    **/

  async create(dto: CreateCustomerDto): Promise<Customer> {
    console.log('[CustomerService.create] DTO recibido:', dto);
    const customer = this.customerRepo.create(dto);
    console.log('[CustomerService.create] Entidad a guardar:', customer);
    const saved = await this.customerRepo.save(customer);
    console.log('[CustomerService.create] Guardado:', saved);
    return saved;
  }


  async findAll(): Promise<Customer[]> {
    return this.customerRepo.find();
  }

  async findOne(id: string): Promise<Customer | null> {
    return this.customerRepo.findOne({ where: { id } });
  }
}

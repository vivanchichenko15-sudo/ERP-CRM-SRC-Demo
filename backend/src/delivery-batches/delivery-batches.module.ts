import { Module } from '@nestjs/common';
import { DeliveryBatchesService } from './delivery-batches.service';
import { DeliveryBatchesController } from './delivery-batches.controller';

@Module({
  controllers: [DeliveryBatchesController],
  providers: [DeliveryBatchesService],
  exports: [DeliveryBatchesService],
})
export class DeliveryBatchesModule {}

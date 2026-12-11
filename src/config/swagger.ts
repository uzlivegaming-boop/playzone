import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function SwaggerSetup(app: INestApplication){
    const config = new DocumentBuilder()
        .setTitle('Uzbek Playzone Games')
        .setDescription('The Playzone API description')
        .setVersion('2.0.3')
        .addBearerAuth()
        .build();


        const document = ()=> SwaggerModule.createDocument(app, config)
        SwaggerModule.setup('api/swagger', app, document)
}
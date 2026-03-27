import { setupNavigation } from "./modules/navigation";
import { setupContactForm } from "./modules/contact";

function bootstrap(): void {
  setupNavigation();
  setupContactForm();
}

bootstrap();

//const app = new BookController(new BookModel(), new BookView());

//S
class Article {
    constructor(title, content) {
        this.title = title;
        this.content = content;
    }
}

class SaveArticle {
    save(article) {
        console.log(`Збереження статті: "${article.title}"`);
    }
}

class PrintArticle {
    print(article) {
        console.log(`Друк статті:\nЗаголовок: ${article.title}\nЗміст: ${article.content}`);
    }
}

const article = new Article("SOLID у JavaScript", "Принцип єдиної відповідальності...");
const saver = new SaveArticle();
const printer = new PrintArticle();
saver.save(article);
printer.print(article);


//O
class DeliveryCostCalculator {
    constructor(type, weight) {
        this.type = type;
        this.weight = weight;
    }

    calculateCost() {
        return this.type.calculateCost(this.weight);
    }
}

class CourierDeliveryCostCalculator {
    calculateCost(weight) {
        return weight * 10;
    }
}

class PostalDeliveryCostCalculator {
    calculateCost(weight) {
        return weight * 5;
    }
}

const courier = new CourierDeliveryCostCalculator();
const postal = new PostalDeliveryCostCalculator();

const courierCalculator = new DeliveryCostCalculator(courier, 2);
const postalCalculator = new DeliveryCostCalculator(postal, 2);

//L
class Payment {
    pay(amount) {
        throw new Error('Method pay() must be implemented.');
    }
}

class CreditCardPayment extends Payment {
    pay(amount) {
        console.log(`Оплата карткою: ${amount} грн.`);
    }
}

class PayPalPayment extends Payment {
    pay(amount) {
        console.log(`Оплата через PayPal: ${amount} грн.`);
    }
}

class BankTransferPayment extends Payment {
    pay(amount) {
        console.log(`Банківський переказ: ${amount} грн.`);
    }
}

function processPayment(paymentMethod, amount) {
    paymentMethod.pay(amount);
}

const creditPayment = new CreditCardPayment();
const paypalPayment = new PayPalPayment();
const bankPayment = new BankTransferPayment();

processPayment(creditPayment, 100);
processPayment(paypalPayment, 200);
processPayment(bankPayment, 300);

//I

class PlayControl {
    play() {
        console.log("Відтворення медіа");
    }   
}

class PauseControl {
    pause() {
        console.log("Пауза медіа");
    }
}

class NavigationControl {
    next() {
        console.log("Наступний трек");
    }
    previous() {
        console.log("Попередній трек");
    }
}

class AudioPlayer {
    constructor() {
        this.playControl = new PlayControl();
        this.pauseControl = new PauseControl();
        this.navigationControl = new NavigationControl();
    }

    play() {
        this.playControl.play();
    }
    
    pause() {
        this.pauseControl.pause();
    }
    
    next() {
        this.navigationControl.next();
    }
    
    previous() {
        this.navigationControl.previous();
    }
}

class SimplePlayer {
    constructor() {
        this.playControl = new PlayControl();
        this.pauseControl = new PauseControl();
    }

    play() {
        this.playControl.play();
    }
    
    pause() {
        this.pauseControl.pause();
    }
}

class RadioPlayer {
    constructor() {
        this.playControl = new PlayControl();
    }

    play() {
        this.playControl.play();
    }
}

const audioPlayer = new AudioPlayer();
audioPlayer.play();
audioPlayer.pause();
audioPlayer.next();
audioPlayer.previous();

const simplePlayer = new SimplePlayer();
simplePlayer.play();
simplePlayer.pause();

const radioPlayer = new RadioPlayer();
radioPlayer.play(); 

//D
class UserService {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async fetchUser(id) {
    return await this.apiClient.fetchUser(id);
  }
}

class SomeFixedAPIClient {
  async fetchUser(id) {
    return { id, name: "John Doe" };
  }
}

const apiClient = new SomeFixedAPIClient();
const userService = new UserService(apiClient);
userService.fetchUser(1).then(user => console.log(user));
 
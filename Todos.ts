class Todos {
    todos: Array<string>;

    constructor(todos?: Array<string>) {
        if (todos !== undefined)
            this.todos = todos;
        else
            this.todos = new Array<string>();
    }

    addItem(item: string) {
        this.todos.push(item);
    }

    getItem(id: number): string {
        if (id < 0 || id > this.todos.length)
            throw Error("Invalid id provided");

        return this.todos[id]!;
    }


    removeItem(i: number) {
        if (i < 0 || i > this.todos.length)
            throw Error("Invalid id provided");

        this.todos.splice(i, 1);
    }

    toString(): string {
        return "List:\n" + this.todos.map((item, i) => `${i + 1}) ${item}`).join("\n");
    }
}

let todosList = new Todos();

console.log(todosList.toString());

todosList.addItem("do good stuff");
todosList.addItem("do great stuff");
todosList.addItem("do awesome stuff");
todosList.addItem("do amazing stuff");
console.log(todosList.toString());

todosList.removeItem(2);
console.log(todosList.toString());

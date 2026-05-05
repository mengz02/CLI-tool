# CLI tool

A simple command line tool to add, complete, delete and list tasks from your terminal.

## Requirements
Node.js v17 or higher
npm v8 or higher

verify your versions
```bash
node -v
npm -v
```
download from [nodejs.org] (https://nodejs.org)

## Installation

1. Clone the repository 
```bash
    git clone
```

2. Navigate into the folder
```bash
    cd cli-tool
```

3. Install dependecies
```bash
npm intsall
```


## Usage
```bash
node cli.js 
```

### Commands
```bash
node cli.js add <desc>      adds tasks with the given description


node cli.js delete <id>     deletes a task using the i.d given as the refrence.


node cli.js complete<id>    adds a mark using the i.d as refrence to show a task is completed


node cli.js list            list all tasks
```

```bash
node cli.js add "Buy milk"
node cli.js add "Go running"
node cli.js add "Read a book"

node cli.js list 

node cli.js complete 1

node cli.js delete 2

node cli.js list 
```


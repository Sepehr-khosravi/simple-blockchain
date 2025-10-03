const Block = require("./block");


class BlockChain{
    constructor(){
        this.chain = [Block.genesisBlock()];
    }
    addBlock({data}){
        const newBlock = Block.mineBlock({
            lastBlock : this.chain[this.chain.length - 1] ,data 
        });
        this.chain.push(newBlock);
    }
}

module.exports = BlockChain;
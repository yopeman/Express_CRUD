class CrudController {
    constructor(model) {
        this.model = model;
        if (model.findAll) {
            this.type = 'sequelize';
        } else if (model.find) {
            this.type = 'mongoose';
        } else {
            throw new Error("This class only supported sequelize or mongoose database schema");
        }
    }

    create = async (data, allowedFields) => {
        try {
            // Filter data if allowedFields is provided
            const filteredData = allowedFields ? Object.keys(data)
                .filter(key => allowedFields.includes(key))
                .reduce((obj, key) => {
                    obj[key] = data[key];
                    return obj;
                }, {}) : data;

            if (this.type === 'sequelize') {
                const newItem = await this.model.create(filteredData);
                return newItem;
            } else {
                // For Mongoose, you can also use: const newItem = new this.model(filteredData); await newItem.save();
                const newItem = await this.model.create(filteredData);
                return newItem;
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    readAll = async (allowedFields, whereClose) => {
        try {
            let options = {};

            // Apply WHERE clause for Sequelize or filter for Mongoose
            if (whereClose) {
                if (this.type === 'sequelize') {
                    options.where = whereClose;
                } else {
                    options = whereClose; // For Mongoose, this is a filter object
                }
            }

            // Select specific fields if allowedFields is provided
            if (allowedFields) {
                if (this.type === 'sequelize') {
                    options.attributes = allowedFields;
                } else {
                    options.select = allowedFields.join(' ');
                }
            }

            if (this.type === 'sequelize') {
                const items = await this.model.findAll(options);
                return items;
            } else {
                const items = await this.model.find(options);
                return items;
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    readOne = async (id, allowedFields, whereClose) => {
        try {
            let options = {};

            // Build the base options for the query
            if (whereClose) {
                if (this.type === 'sequelize') {
                    options.where = whereClose;
                } else {
                    Object.assign(options, whereClose);
                }
            }

            // Select specific fields if allowedFields is provided
            if (allowedFields) {
                if (this.type === 'sequelize') {
                    options.attributes = allowedFields;
                } else {
                    options.select = allowedFields.join(' ');
                }
            }

            if (this.type === 'sequelize') {
                const item = await this.model.findByPk(id, options);
                if (!item) {
                    throw new Error('Record not found');
                }
                return item;
            } else {
                // For Mongoose, combine the ID and other where conditions
                const finalCondition = { _id: id, ...options };
                const item = await this.model.findOne(finalCondition).select(options.select || {});
                if (!item) {
                    throw new Error('Record not found');
                }
                return item;
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    update = async (id, data, allowedFields, whereClose) => {
        try {
            // Filter data if allowedFields is provided
            const filteredData = allowedFields ? Object.keys(data)
                .filter(key => allowedFields.includes(key))
                .reduce((obj, key) => {
                    obj[key] = data[key];
                    return obj;
                }, {}) : data;

            if (this.type === 'sequelize') {
                const options = {
                    where: { id: id }
                };
                if (whereClose) {
                    options.where = { ...options.where, ...whereClose };
                }
                const [affectedRows] = await this.model.update(filteredData, options);
                if (affectedRows === 0) {
                    throw new Error('Record not found or not updated');
                }
                // Fetch and return the updated record
                const updatedItem = await this.model.findByPk(id);
                return updatedItem;
            } else {
                const options = {
                    new: true // Return the updated document
                };
                const updateQuery = { _id: id, ...whereClose };
                const updatedItem = await this.model.findByIdAndUpdate(updateQuery, filteredData, options);
                if (!updatedItem) {
                    throw new Error('Record not found or not updated');
                }
                return updatedItem;
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    }

    delete = async (id, whereClose) => {
        try {
            if (this.type === 'sequelize') {
                const options = {
                    where: { id: id }
                };
                if (whereClose) {
                    options.where = { ...options.where, ...whereClose };
                }
                const deletedRows = await this.model.destroy(options);
                if (deletedRows === 0) {
                    throw new Error('Record not found or not deleted');
                }
                return { message: 'Record deleted successfully' };
            } else {
                const deleteQuery = { _id: id, ...whereClose };
                const deletedItem = await this.model.findByIdAndDelete(deleteQuery);
                if (!deletedItem) {
                    throw new Error('Record not found or not deleted');
                }
                return { message: 'Record deleted successfully' };
            }
        } catch (error) {
            console.error(error);
            throw error;
        }
    }
}

export default CrudController;